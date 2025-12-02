import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.7.1";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

// Helper function to convert ArrayBuffer to base64 in chunks to avoid stack overflow
function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  const chunkSize = 32768; // 32KB chunks
  let binary = '';
  
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const chunk = bytes.slice(i, i + chunkSize);
    binary += String.fromCharCode(...chunk);
  }
  
  return btoa(binary);
}

// Build template-specific prompt - Apply visual style but NO TEXT
function buildTemplatePrompt(templateData: any): string {
  const template = templateData?.template || "minimalist";
  
  // Base instruction - NO TEXT, only visual styling
  let prompt = `Transforme esta foto de comida em uma imagem estilizada para Instagram (1080x1080px).

REGRAS CRÍTICAS ABSOLUTAS:
- NÃO ADICIONE NENHUM TEXTO, NÚMERO, PREÇO, LETRA OU PALAVRA
- NÃO ADICIONE LOGO OU MARCA D'ÁGUA
- NÃO ESCREVA NADA NA IMAGEM - ZERO TEXTO
- Mantenha a comida EXATAMENTE como está (não modifique ingredientes)
- A imagem deve ter APENAS elementos visuais decorativos, NUNCA texto

`;

  // Template-specific visual styling
  switch (template) {
    case "promotion":
      prompt += `
ESTILO PROMOÇÃO - Visual impactante para ofertas:
- Adicione elementos visuais de PROMOÇÃO: chamas sutis, explosões de cor nas bordas, estrelas, raios de luz
- Use cores vibrantes: vermelho, amarelo, laranja como acentos e bordas
- Crie sensação de urgência e energia com elementos gráficos decorativos
- Adicione badges visuais decorativos (SEM TEXTO): selos coloridos, estrelas, fitas
- Background com gradientes quentes e dinâmicos (vermelho/laranja)
- Estilo "fast food promocional" com energia e vibração
- Bordas podem ter efeitos de fogo ou brilho`;
      break;
      
    case "premium":
      prompt += `
ESTILO PREMIUM - Visual sofisticado e luxuoso:
- Elementos decorativos elegantes: bordas douradas, molduras refinadas ornamentais
- Paleta de cores: preto, dourado, bordô, tons escuros sofisticados
- Iluminação dramática e atmosférica com brilhos dourados
- Texturas refinadas de fundo: mármore escuro, madeira nobre, veludo
- Detalhes sutis de luxo: reflexos dourados, partículas brilhantes
- Estilo "restaurante fine dining" com elegância máxima
- Moldura ou borda decorativa em estilo art déco ou clássico`;
      break;
      
    case "menu":
      prompt += `
ESTILO MENU - Visual de cardápio profissional:
- Layout com moldura ou borda decorativa estilo cardápio
- Cores terrosas e naturais: marrom, bege, verde oliva, creme
- Elementos rústicos: textura de papel craft, madeira natural, elementos vintage
- Fundo com overlay suave na parte inferior (área escurecida para futuros textos)
- Estilo "cardápio de restaurante italiano/bistrô" com charme rústico
- Decorações como folhas, especiarias, ou utensílios ilustrados nas bordas`;
      break;
      
    case "minimalist":
    default:
      prompt += `
ESTILO MINIMALISTA - Visual clean e moderno:
- Composição limpa e moderna sem elementos decorativos extras
- Fundo neutro, levemente desfocado ou em tons neutros
- Iluminação suave, natural e uniforme
- Cores neutras com a comida como protagonista absoluta
- Sem bordas ou com borda muito sutil e clean
- Estilo "food photography moderna" de revista
- Apenas ajustes de cor, luz e enquadramento`;
      break;
  }

  prompt += `

IMPORTANTE: O resultado deve ser uma imagem 1080x1080px com o estilo visual do template "${template}" aplicado.
A imagem deve estar PRONTA para receber textos sobrepostos posteriormente (via código, não IA).
LEMBRE-SE: ABSOLUTAMENTE NENHUM TEXTO, NÚMERO OU LETRA NA IMAGEM.`;

  return prompt;
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { photoId, comboId, imageUrl, templateData } = await req.json();

    // Determine if we're working with a photo or combo
    const isCombo = !!comboId;
    const itemId = isCombo ? comboId : photoId;
    const tableName = isCombo ? "combo_photos" : "photos";

    if (!itemId || !imageUrl) {
      return new Response(
        JSON.stringify({ error: `${isCombo ? 'comboId' : 'photoId'} and imageUrl are required` }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const supabaseClient = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
    );

    // Check user's plan - fetch user_id from the appropriate table
    const { data: item, error: itemError } = await supabaseClient
      .from(tableName)
      .select("user_id")
      .eq("id", itemId)
      .single();

    if (itemError) throw itemError;

    const { data: profile, error: profileError } = await supabaseClient
      .from("profiles")
      .select("plan")
      .eq("id", item.user_id)
      .single();

    if (profileError) throw profileError;

    // Only allow for unlimited plan
    if (profile.plan !== "unlimited") {
      return new Response(
        JSON.stringify({ error: "This feature is only available for Unlimited plan" }),
        { status: 403, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY not configured");
    }

    // Fetch the image
    const imageResponse = await fetch(imageUrl);
    if (!imageResponse.ok) {
      throw new Error("Failed to fetch image");
    }

    const imageBlob = await imageResponse.blob();
    const arrayBuffer = await imageBlob.arrayBuffer();
    const base64Image = arrayBufferToBase64(arrayBuffer);

    // Build template-specific prompt (visual style only, no text)
    let templatePrompt = buildTemplatePrompt(templateData);

    console.log("Template selected:", templateData?.template);
    console.log("Prompt being used:", templatePrompt.substring(0, 200) + "...");

    // Build content array
    const messageContent: any[] = [
      {
        type: "text",
        text: templatePrompt
      },
      {
        type: "image_url",
        image_url: {
          url: `data:image/jpeg;base64,${base64Image}`
        }
      }
    ];

    // Use Lovable AI to create styled Instagram photo (no text)
    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-pro-image-preview",
        messages: [
          {
            role: "user",
            content: messageContent
          }
        ],
        modalities: ["image", "text"]
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Lovable AI error:", response.status, errorText);
      throw new Error(`Lovable AI error: ${response.status}`);
    }

    const data = await response.json();
    const optimizedImageUrl = data.choices?.[0]?.message?.images?.[0]?.image_url?.url;

    if (!optimizedImageUrl) {
      throw new Error("No image returned from Lovable AI");
    }

    // Upload the optimized image to storage
    const base64Data = optimizedImageUrl.split(',')[1];
    const imageBuffer = Uint8Array.from(atob(base64Data), c => c.charCodeAt(0));
    
    const fileName = `${item.user_id}/instagram-${isCombo ? 'combo' : 'photo'}-${Date.now()}.jpg`;
    const { error: uploadError } = await supabaseClient.storage
      .from("photos")
      .upload(fileName, imageBuffer, {
        contentType: "image/jpeg",
        upsert: false,
      });

    if (uploadError) throw uploadError;

    const { data: { publicUrl } } = supabaseClient.storage
      .from("photos")
      .getPublicUrl(fileName);

    // Update the record with Instagram optimized URL
    const { error: updateError } = await supabaseClient
      .from(tableName)
      .update({ instagram_optimized_url: publicUrl })
      .eq("id", itemId);

    if (updateError) throw updateError;

    // Log AI usage
    const logData: any = {
      user_id: item.user_id,
      operation_type: "instagram_template",
      model_used: "google/gemini-3-pro-image-preview",
      estimated_cost_brl: 0.11,
      status: "success",
      metadata: {
        template_style: templateData?.template || "minimalist",
        has_logo: false, // Logo will be added via Canvas, not AI
      },
    };

    if (photoId) logData.photo_id = photoId;
    if (comboId) logData.combo_id = comboId;

    await supabaseClient.from("ai_usage_logs").insert(logData);

    console.log("Successfully generated styled image for template:", templateData?.template);

    return new Response(
      JSON.stringify({ instagram_optimized_url: publicUrl }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error optimizing for Instagram:", error);

    // Try to log failed AI usage
    try {
      const { photoId, comboId, imageUrl } = await req.json();
      const isCombo = !!comboId;
      const itemId = isCombo ? comboId : photoId;
      const tableName = isCombo ? "combo_photos" : "photos";

      if (itemId) {
        const supabaseClient = createClient(
          Deno.env.get("SUPABASE_URL") ?? "",
          Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
        );

        const { data: item } = await supabaseClient
          .from(tableName)
          .select("user_id")
          .eq("id", itemId)
          .single();

        if (item) {
          const logData: any = {
            user_id: item.user_id,
            operation_type: "instagram_template",
            model_used: "google/gemini-3-pro-image-preview",
            estimated_cost_brl: 0.11,
            status: "failed",
            error_message: error instanceof Error ? error.message : "Unknown error",
          };

          if (photoId) logData.photo_id = photoId;
          if (comboId) logData.combo_id = comboId;

          await supabaseClient.from("ai_usage_logs").insert(logData);
        }
      }
    } catch (logError) {
      console.error("Failed to log AI usage error:", logError);
    }

    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
