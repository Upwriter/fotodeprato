import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.7.1";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { photoId, dishName, cuisineType } = await req.json();

    if (!photoId || !dishName) {
      return new Response(
        JSON.stringify({ error: "photoId and dishName are required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const supabaseClient = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
    );

    // Check user's plan
    const { data: photo, error: photoError } = await supabaseClient
      .from("photos")
      .select("user_id")
      .eq("id", photoId)
      .single();

    if (photoError) throw photoError;

    const { data: profile, error: profileError } = await supabaseClient
      .from("profiles")
      .select("plan, restaurant_name, cuisine_type")
      .eq("id", photo.user_id)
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

    // Generate captions using Lovable AI
    const prompt = `Você é um especialista em marketing para restaurantes no Instagram. 
Gere 4 legendas diferentes e criativas para uma foto de comida no Instagram.

Prato: ${dishName}
Restaurante: ${profile.restaurant_name}
Tipo de culinária: ${cuisineType || profile.cuisine_type || "contemporânea"}

Requisitos para cada legenda:
1. Deve ser atraente e convidar o cliente a visitar o restaurante
2. Incluir emojis relevantes (não exagere, máximo 3-4 emojis)
3. Tamanho adequado para Instagram (não muito longa)
4. Cada legenda deve ter um estilo diferente: casual, elegante, descritiva, ou emotiva
5. NÃO incluir hashtags nas legendas (usuário vai adicionar depois)

Retorne APENAS as 4 legendas, separadas por "---" (três hífens em uma linha). Sem numeração ou marcadores.`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: "Você é um especialista em marketing de restaurantes e redes sociais." },
          { role: "user", content: prompt }
        ],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Lovable AI error:", response.status, errorText);
      throw new Error(`Lovable AI error: ${response.status}`);
    }

    const data = await response.json();
    const generatedText = data.choices[0].message.content;

    // Split captions by "---"
    const captions = generatedText
      .split("---")
      .map((c: string) => c.trim())
      .filter((c: string) => c.length > 0);

    console.log("Generated captions:", captions);

    // Update photo with captions
    const { error: updateError } = await supabaseClient
      .from("photos")
      .update({ instagram_captions: captions })
      .eq("id", photoId);

    if (updateError) throw updateError;

    // Log AI usage
    await supabaseClient.from("ai_usage_logs").insert({
      user_id: photo.user_id,
      operation_type: "instagram_captions",
      model_used: "google/gemini-2.5-flash",
      estimated_cost_brl: 0.01,
      photo_id: photoId,
      status: "success",
    });

    return new Response(
      JSON.stringify({ captions }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error generating Instagram captions:", error);

    // Try to log failed AI usage
    try {
      const body = await req.json().catch(() => ({}));
      const reqPhotoId = body.photoId;

      if (reqPhotoId) {
        const supabaseClient = createClient(
          Deno.env.get("SUPABASE_URL") ?? "",
          Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
        );

        const { data: photoData } = await supabaseClient
          .from("photos")
          .select("user_id")
          .eq("id", reqPhotoId)
          .single();

        if (photoData) {
          await supabaseClient.from("ai_usage_logs").insert({
            user_id: photoData.user_id,
            operation_type: "instagram_captions",
            model_used: "google/gemini-2.5-flash",
            estimated_cost_brl: 0.01,
            photo_id: reqPhotoId,
            status: "failed",
            error_message: error instanceof Error ? error.message : "Unknown error",
          });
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