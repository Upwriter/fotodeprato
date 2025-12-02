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
  let prompt = `TAREFA: Transformar esta foto de comida aplicando o estilo visual "${template.toUpperCase()}" para Instagram (1080x1080px).

## REGRAS ABSOLUTAS E INVIOLÁVEIS:
1. ZERO TEXTO - Não adicione NENHUM texto, número, preço, letra, palavra ou caractere
2. ZERO LOGOS - Não adicione nenhuma logo ou marca d'água
3. PRESERVE A COMIDA - Não modifique, adicione ou remova ingredientes
4. APENAS ESTILIZAÇÃO VISUAL - Aplique SOMENTE o estilo visual do template

`;

  // Template-specific visual styling with EMPHATIC instructions
  switch (template) {
    case "promotion":
      prompt += `## ESTILO PROMOÇÃO - VOCÊ DEVE OBRIGATORIAMENTE APLICAR TODOS ESTES ELEMENTOS:

ELEMENTOS VISUAIS OBRIGATÓRIOS (faça TODOS):
✅ BORDAS VIBRANTES - Adicione bordas grossas em vermelho (#FF0000), amarelo (#FFD700) ou laranja (#FF6600)
✅ EFEITOS DE LUZ - Raios de luz, brilhos intensos, explosões de cor saindo das bordas
✅ GRADIENTE DE FUNDO QUENTE - Aplique gradiente vermelho→laranja→amarelo atrás ou ao redor da comida
✅ ELEMENTOS DECORATIVOS - Estrelas, faíscas, chamas sutis, badges coloridos (SEM TEXTO)
✅ ENERGIA VISUAL - A imagem DEVE gritar "PROMOÇÃO" e "OFERTA" visualmente
✅ CONTRASTE ALTO - Cores saturadas e vibrantes ao máximo

REFERÊNCIA VISUAL: Pense em anúncios de fast food em promoção, banners de Black Friday, ofertas relâmpago.
A imagem final deve ter impacto visual IMEDIATO como uma promoção real.`;
      break;
      
    case "premium":
      prompt += `## ESTILO PREMIUM - VOCÊ DEVE OBRIGATORIAMENTE APLICAR TODOS ESTES ELEMENTOS:

ELEMENTOS VISUAIS OBRIGATÓRIOS (faça TODOS):
✅ MOLDURA DOURADA - Adicione uma moldura elegante em dourado (#D4AF37) ou bronze
✅ FUNDO ESCURO SOFISTICADO - Preto, bordô escuro, ou azul noturno profundo
✅ DETALHES EM OURO - Filetes dourados, cantos ornamentados, arabescos sutis
✅ ILUMINAÇÃO DRAMÁTICA - Luz focada na comida com sombras profundas e elegantes
✅ TEXTURA DE LUXO - Mármore escuro, veludo, ou madeira nobre como elementos de fundo
✅ PARTÍCULAS BRILHANTES - Adicione sutis partículas douradas/luminosas flutuando

REFERÊNCIA VISUAL: Pense em restaurantes Michelin, cardápios de fine dining, propagandas de whisky premium.
A imagem final deve transmitir LUXO, SOFISTICAÇÃO e EXCLUSIVIDADE.`;
      break;
      
    case "menu":
      prompt += `## ESTILO MENU/CARDÁPIO - VOCÊ DEVE OBRIGATORIAMENTE APLICAR TODOS ESTES ELEMENTOS:

ELEMENTOS VISUAIS OBRIGATÓRIOS (faça TODOS):
✅ MOLDURA RÚSTICA - Borda em estilo papel craft, pergaminho ou madeira natural
✅ CORES TERROSAS - Tons de marrom (#8B4513), bege (#F5DEB3), verde oliva (#808000), creme
✅ TEXTURA DE PAPEL - Aplique textura de papel envelhecido ou craft no fundo/bordas
✅ ELEMENTOS VINTAGE - Ilustrações sutis de talheres, especiarias, folhas nas bordas
✅ ÁREA PARA TEXTO - Deixe espaço claro na parte inferior (overlay escurecido suave)
✅ ATMOSFERA ACOLHEDORA - Iluminação quente como luz de vela ou ambiente de bistrô

REFERÊNCIA VISUAL: Pense em cardápios de restaurantes italianos, bistrôs franceses, cafeterias artesanais.
A imagem final deve parecer uma PÁGINA DE CARDÁPIO elegante e convidativa.`;
      break;
      
    case "minimalist":
    default:
      prompt += `## ESTILO MINIMALISTA - VOCÊ DEVE OBRIGATORIAMENTE APLICAR TODOS ESTES ELEMENTOS:

ELEMENTOS VISUAIS OBRIGATÓRIOS (faça TODOS):
✅ FUNDO LIMPO - Branco, cinza claro (#F5F5F5), ou bege neutro sem distrações
✅ ZERO DECORAÇÕES - NÃO adicione bordas, molduras, elementos gráficos ou decorativos
✅ ILUMINAÇÃO SUAVE - Luz natural, uniforme, sem sombras dramáticas
✅ COMPOSIÇÃO CLEAN - A comida é o ÚNICO protagonista, nada mais
✅ CORES NEUTRAS - Apenas ajustes sutis de cor e contraste
✅ ASPECTO DE REVISTA - Estilo editorial de food photography moderna

REFERÊNCIA VISUAL: Pense em fotos de revistas como Bon Appétit, food blogs minimalistas, feeds clean do Instagram.
A imagem final deve ser ELEGANTE NA SIMPLICIDADE, sem nenhum elemento extra.`;
      break;
  }

  prompt += `

## RESULTADO ESPERADO:
- Formato: 1080x1080px (quadrado perfeito para Instagram)
- Estilo: ${template.toUpperCase()} conforme instruções acima
- A comida deve continuar apetitosa e autêntica
- A imagem estará PRONTA para receber textos via código (não via IA)

LEMBRETE FINAL: ABSOLUTAMENTE NENHUM TEXTO, NÚMERO OU LETRA NA IMAGEM GERADA.`;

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
