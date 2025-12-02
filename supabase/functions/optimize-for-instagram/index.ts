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

// Build template-specific prompt based on user customization
function buildTemplatePrompt(templateData: any): string {
  if (!templateData) {
    return "Redimensione esta imagem para o formato quadrado 1080x1080px perfeito para o Instagram. Mantenha a comida centralizada e preserve toda a qualidade visual. Se necessário, adicione um fundo desfocado suave nas laterais para preencher o quadrado sem distorcer a imagem.";
  }

  const { template, dishName, normalPrice, promoPrice, customText, logo, logoPosition, logoSize, logoRotation, logoOpacity, logoRounded } = templateData;

  let basePrompt = `Crie uma imagem PROFISSIONAL para Instagram (1080x1080px) da comida mostrada na foto.

IMPORTANTE: Mantenha a comida EXATAMENTE como está na foto original. Não adicione, remova ou modifique ingredientes.

`;

  // Template-specific styling
  switch (template) {
    case "minimalist":
      basePrompt += `ESTILO MINIMALISTA:
- Design clean e elegante com muito espaço em branco
- Tipografia moderna e sóbria (sans-serif fina)
- Cores neutras suaves (branco, cinza claro, bege)
- Layout simétrico e equilibrado
- Sombras sutis e discretas
`;
      break;

    case "promotion":
      basePrompt += `ESTILO PROMOÇÃO:
- Design vibrante e chamativo para destacar ofertas
- Tipografia bold e impactante
- Cores quentes e energéticas (vermelho, laranja, amarelo)
- Elementos visuais de destaque (badges, estrelas, setas)
- Contraste alto para chamar atenção
`;
      break;

    case "menu":
      basePrompt += `ESTILO MENU/CARDÁPIO:
- Design clássico e convidativo de restaurante
- Tipografia elegante com serifa
- Cores terrosas e acolhedoras (marrom, verde oliva, dourado)
- Layout organizado como um item de cardápio
- Elementos decorativos sutis (linhas, ornamentos)
`;
      break;

    case "premium":
      basePrompt += `ESTILO PREMIUM:
- Design sofisticado e luxuoso
- Tipografia refinada (serif elegante ou sans moderna)
- Paleta de cores ricas (preto, dourado, vinho, verde escuro)
- Acabamentos premium (gradientes sutis, texturas nobres)
- Composição assimétrica e artística
`;
      break;
  }

  // Add text elements
  basePrompt += `\nTEXTOS A INCLUIR NA IMAGEM:
`;

  if (dishName) {
    basePrompt += `- Nome do prato: "${dishName}" (destaque principal, fonte grande)\n`;
  }

  if (normalPrice && promoPrice) {
    basePrompt += `- Preço original: "${normalPrice}" (riscado ou menor)\n`;
    basePrompt += `- Preço promocional: "${promoPrice}" (GRANDE DESTAQUE em vermelho/laranja)\n`;
  } else if (normalPrice) {
    basePrompt += `- Preço: "${normalPrice}" (fonte média, legível)\n`;
  } else if (promoPrice) {
    basePrompt += `- Preço especial: "${promoPrice}" (DESTAQUE)\n`;
  }

  if (customText) {
    basePrompt += `- Texto adicional: "${customText}" (fonte secundária)\n`;
  }

  // Logo instructions
  if (logo) {
    const positionMap: Record<string, string> = {
      "top-left": "canto superior esquerdo",
      "top-right": "canto superior direito", 
      "bottom-left": "canto inferior esquerdo",
      "bottom-right": "canto inferior direito",
      "center": "centralizado no topo"
    };

    const sizeMap: Record<string, string> = {
      "small": "8-10% da largura total da imagem (discreto)",
      "medium": "12-15% da largura total da imagem (padrão)",
      "large": "18-22% da largura total da imagem (destacado)"
    };
    
    basePrompt += `\nLOGO:
- Uma SEGUNDA IMAGEM foi fornecida contendo o logo do restaurante
- COPIE E COLE esse logo EXATAMENTE como está na segunda imagem
- Posicione o logo no ${positionMap[logoPosition] || "canto superior esquerdo"}
- Tamanho do logo: ${sizeMap[logoSize] || sizeMap["medium"]}`;

    // Add rotation instruction
    if (logoRotation && logoRotation !== "0") {
      basePrompt += `\n- Rotacione o logo ${logoRotation}° (graus)`;
    }

    // Add opacity instruction
    if (logoOpacity && logoOpacity !== "100") {
      basePrompt += `\n- Aplique opacidade de ${logoOpacity}% ao logo`;
    }

    // Add rounded corners instruction
    if (logoRounded) {
      basePrompt += `\n- Aplique bordas completamente arredondadas (formato circular) ao logo`;
    } else {
      basePrompt += `\n- Mantenha bordas sutilmente arredondadas no logo`;
    }

    basePrompt += `
- Mantenha o logo em ALTA QUALIDADE e proporções originais
- O logo deve ser nítido e claramente visível
`;
  }

  basePrompt += `\nREQUISITOS TÉCNICOS:
- Formato: 1080x1080px quadrado perfeito
- Resolução alta para Instagram
- Composição equilibrada com a comida como protagonista
- Todos os textos legíveis em dispositivos móveis
- Estilo visual consistente com o template escolhido
- Foto da comida centralizada e em destaque

CRÍTICO: NÃO ALTERE A COMIDA! Apenas adicione os elementos gráficos ao redor/sobre a foto.`;

  return basePrompt;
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

    // Build template-specific prompt
    let templatePrompt = buildTemplatePrompt(templateData);

    // Build content array dynamically to include logo when present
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

    // If user provided a logo, add it as a second image for the AI
    if (templateData?.logo) {
      messageContent.push({
        type: "image_url",
        image_url: {
          url: templateData.logo // Already in data:image/...;base64,... format
        }
      });
    }

    // Use Lovable AI to create Instagram photo with template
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
        template_style: templateData?.template,
        has_logo: !!templateData?.logo,
      },
    };

    if (photoId) logData.photo_id = photoId;
    if (comboId) logData.combo_id = comboId;

    await supabaseClient.from("ai_usage_logs").insert(logData);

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