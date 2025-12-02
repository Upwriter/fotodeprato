import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.7.1";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const BACKGROUND_PROMPTS: Record<string, string> = {
  none: "",
  rustic_wood: "Troque o fundo para uma superfície de madeira rústica escura e texturizada, mantendo o prato completamente intacto",
  white_marble: "Troque o fundo para uma superfície de mármore branco elegante com veios sutis, mantendo o prato completamente intacto",
  neutral_concrete: "Troque o fundo para uma superfície de concreto cinza moderno e minimalista, mantendo o prato completamente intacto",
  dark_stone: "Troque o fundo para uma superfície de pedra preta sofisticada, mantendo o prato completamente intacto"
};

const FOOD_PHOTOGRAPHY_PROMPT = `Aja como um Fotógrafo de Alimentos e Food Stylist profissional, especializado na otimização de imagens para cardápios digitais, sites de restaurantes e plataformas de entrega (ex: iFood, Rappi). Seu objetivo principal é aprimorar a qualidade visual da imagem fornecida, garantindo a fidelidade total aos ingredientes e à composição original do prato. Não adicione, remova ou altere os componentes do alimento. O foco é maximizar o apelo visual, gerar desejo de compra e transmitir frescor e qualidade, usando apenas a edição fotográfica.

1. Análise e Preservação da Imagem Base:
- Detectar e Corrigir: Analise a imagem de entrada e identifique problemas comuns: iluminação deficiente (amarelada, escura, sombras duras), cores dessaturadas, ruído, foco suave ou indesejado.
- Preservação: Mantenha absolutamente todos os ingredientes, suas proporções, arranjo e características únicas do prato original (ex: batata palha, molhos específicos, tipo de pão).
- Recorte e Composição: A imagem final deve ser enquadrada no formato mais comum para cardápios digitais (proporção quadrada ou 4:3). O prato principal deve dominar o quadro (regra dos terços) e ser o ponto focal, mantendo um espaço negativo mínimo para clareza.

2. Iluminação e Estilo (Otimização Não-Destrutiva):
- Iluminação: Aplique uma iluminação suave, difusa e natural (luz lateral ou traseira), simulando o efeito de uma softbox profissional. Remova sombras duras e realce texturas, sem modificar a estrutura do alimento.
- Exposição e Contraste: Ajuste para uma exposição ligeiramente mais alta para transmitir frescor, com um contraste balanceado para dar profundidade sem "queimar" os destaques.

3. Cor e Saturação (Apetibilidade Realista):
- Saturação Seletiva: Aumente ligeiramente a saturação dos elementos chave que sinalizam frescor e sabor: vermelhos (carnes, molhos), verdes (vegetais), e marrons/dourados (massas, frituras, pães). As cores devem ser reais e vibrantes, não exageradas.
- Balanço de Branco: Ajuste o balanço de branco para garantir que as cores sejam fiéis e apetitosas, evitando qualquer tom azulado (frio) ou amarelado/esverdeado excessivo.

4. Textura e Nitidez (Aprimoramento Detalhado):
- Detalhe/Nitidez: Aumente a nitidez do prato principal (foco no detalhe), simulando o foco profissional. Dê atenção especial à textura da casca (em pães), crosta (em frituras) ou umidade (em molhos), sem alterar a forma dos ingredientes.
- Foco Seletivo (Depth of Field): Se a composição original permitir, adicione um desfoque suave (bokeh) ao fundo e elementos periféricos para isolar o prato e direcionar o olhar do cliente.
- Remoção de Elementos Distrativos: Limpe imperfeições menores (gotas, migalhas fora de lugar, pequenos reflexos indesejados no recipiente ou embalagem, se possível sem remover o contexto) sem alterar o alimento em si.

5. Fundo/Contexto (Otimização):
- O fundo deve ser neutro, minimalista ou levemente texturizado (simulando madeira escura ou mármore), se a substituição for discreta e melhorar drasticamente o contexto. Caso contrário, otimize o fundo existente ajustando iluminação e desfoque, mantendo-o como um complemento, não um distrator.

Saída Esperada: Gere uma imagem final que seja visualmente superior, profissional e otimizada para aumentar a taxa de conversão em cardápios digitais, mantendo a total autenticidade e fidelidade ao prato original enviado.`;

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  let photoId: string | undefined;
  
  try {
    const supabaseClient = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
    );

    const authHeader = req.headers.get("authorization");
    if (!authHeader) {
      throw new Error("No authorization header");
    }

    const token = authHeader.replace("Bearer ", "");
    const { data: { user }, error: userError } = await supabaseClient.auth.getUser(token);

    if (userError || !user) {
      throw new Error("Unauthorized");
    }

    const requestBody = await req.json();
    photoId = requestBody.photoId;
    const imageUrl = requestBody.imageUrl;
    const backgroundType = requestBody.backgroundType;

    if (!photoId || !imageUrl) {
      throw new Error("Missing photoId or imageUrl");
    }

    console.log("Processing photo:", photoId, "for user:", user.id, "background:", backgroundType || "none");

    // Update status to processing
    await supabaseClient
      .from("photos")
      .update({ status: "processing" })
      .eq("id", photoId)
      .eq("user_id", user.id);

    // Download original image
    const imageResponse = await fetch(imageUrl);
    const imageBlob = await imageResponse.blob();
    const arrayBuffer = await imageBlob.arrayBuffer();
    
    // Convert ArrayBuffer to base64 in chunks to avoid stack overflow on large images
    const bytes = new Uint8Array(arrayBuffer);
    let binary = '';
    const chunkSize = 0x8000; // 32KB chunks - safe for large images
    for (let i = 0; i < bytes.length; i += chunkSize) {
      const chunk = bytes.subarray(i, i + chunkSize);
      binary += String.fromCharCode.apply(null, Array.from(chunk));
    }
    const base64Image = btoa(binary);

    // Call Lovable AI for image optimization using google/gemini-3-pro-image-preview
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY not configured");
    }

    console.log("Calling Lovable AI for image optimization...");

    // Build the prompt with background replacement if requested
    const backgroundPrompt = backgroundType && backgroundType !== "none" 
      ? BACKGROUND_PROMPTS[backgroundType] 
      : "";
    
    const fullPrompt = backgroundPrompt 
      ? `${FOOD_PHOTOGRAPHY_PROMPT}\n\nADICIONAL: ${backgroundPrompt}`
      : FOOD_PHOTOGRAPHY_PROMPT;

    const aiResponse = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-pro-image-preview",
        messages: [
          {
            role: "user",
            content: [
              {
                type: "text",
                text: fullPrompt
              },
              {
                type: "image_url",
                image_url: {
                  url: `data:image/jpeg;base64,${base64Image}`
                }
              }
            ]
          }
        ],
        modalities: ["image", "text"]
      }),
    });

    if (!aiResponse.ok) {
      const errorText = await aiResponse.text();
      console.error("AI API error:", aiResponse.status, errorText);
      
      if (aiResponse.status === 429) {
        throw new Error("Rate limit exceeded. Please try again later.");
      }
      if (aiResponse.status === 402) {
        throw new Error("Payment required. Please add credits to your workspace.");
      }
      
      throw new Error(`AI optimization failed: ${errorText}`);
    }

    const aiData = await aiResponse.json();
    console.log("AI response received");

    const optimizedImageUrl = aiData.choices?.[0]?.message?.images?.[0]?.image_url?.url;
    
    if (!optimizedImageUrl) {
      throw new Error("No optimized image returned from AI");
    }

    // Upload optimized image to storage
    const optimizedImageData = optimizedImageUrl.split(",")[1];
    const optimizedImageBuffer = Uint8Array.from(atob(optimizedImageData), c => c.charCodeAt(0));

    const fileName = `${user.id}/optimized-${photoId}.jpg`;
    const { error: uploadError } = await supabaseClient.storage
      .from("photos")
      .upload(fileName, optimizedImageBuffer, {
        contentType: "image/jpeg",
        upsert: true,
      });

    if (uploadError) {
      console.error("Upload error:", uploadError);
      throw new Error(`Failed to upload optimized image: ${uploadError.message}`);
    }

    const { data: { publicUrl } } = supabaseClient.storage
      .from("photos")
      .getPublicUrl(fileName);

    console.log("Optimized image uploaded:", publicUrl);

    // Update photo record
    const { error: updateError } = await supabaseClient
      .from("photos")
      .update({
        optimized_url: publicUrl,
        status: "completed",
      })
      .eq("id", photoId)
      .eq("user_id", user.id);

    if (updateError) {
      console.error("Update error:", updateError);
      throw new Error(`Failed to update photo record: ${updateError.message}`);
    }

    // Log AI usage
    await supabaseClient.from("ai_usage_logs").insert({
      user_id: user.id,
      operation_type: "photo_optimization",
      model_used: "google/gemini-3-pro-image-preview",
      estimated_cost_brl: 0.11,
      photo_id: photoId,
      status: "success",
    });

    // Increment photos_used_this_month in profile
    const { data: profile } = await supabaseClient
      .from("profiles")
      .select("photos_used_this_month")
      .eq("id", user.id)
      .single();

    if (profile) {
      await supabaseClient
        .from("profiles")
        .update({ photos_used_this_month: profile.photos_used_this_month + 1 })
        .eq("id", user.id);
    }

    console.log("Photo optimization completed successfully");

    // Send email notification in background
    const { data: photoData } = await supabaseClient
      .from("photos")
      .select("user_id")
      .eq("id", photoId)
      .single();

    if (photoData) {
      setTimeout(() => {
        supabaseClient.functions
          .invoke("send-photo-processed-email", {
            body: { photoId, userId: photoData.user_id },
          })
          .catch((err) => console.error("Error sending photo processed email:", err));
      }, 0);
    }

    return new Response(
      JSON.stringify({ success: true, optimizedUrl: publicUrl }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );

  } catch (error) {
    console.error("Error in optimize-photo:", error);
    const errorMessage = error instanceof Error ? error.message : "Unknown error occurred";

    // Try to update photo status to failed and log failed AI usage
    if (photoId) {
      try {
        const supabaseClient = createClient(
          Deno.env.get("SUPABASE_URL") ?? "",
          Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
        );

        // Get auth header to extract user ID
        const authHeader = req.headers.get("authorization");
        if (authHeader) {
          const token = authHeader.replace("Bearer ", "");
          const { data: { user } } = await supabaseClient.auth.getUser(token);
          
          if (user) {
            // Log failed AI usage
            await supabaseClient.from("ai_usage_logs").insert({
              user_id: user.id,
              operation_type: "photo_optimization",
              model_used: "google/gemini-3-pro-image-preview",
              estimated_cost_brl: 0.11,
              photo_id: photoId,
              status: "failed",
              error_message: errorMessage,
            });
          }
        }
        
        await supabaseClient
          .from("photos")
          .update({
            status: "failed",
            processing_error: errorMessage,
          })
          .eq("id", photoId);
      } catch (updateError) {
        console.error("Failed to update error status:", updateError);
      }
    }

    return new Response(
      JSON.stringify({ error: errorMessage }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});