import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { Resend } from "https://esm.sh/resend@4.0.0";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.7.1";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { photoId, userId } = await req.json();

    if (!photoId || !userId) {
      return new Response(
        JSON.stringify({ error: "photoId and userId are required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const supabaseClient = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
    );

    // Get user email and photo details
    const { data: userData, error: userError } = await supabaseClient.auth.admin.getUserById(userId);
    if (userError || !userData.user?.email) throw new Error("User not found");

    const { data: photo, error: photoError } = await supabaseClient
      .from("photos")
      .select("dish_name, optimized_url")
      .eq("id", photoId)
      .single();

    if (photoError) throw photoError;

    const { data: profile } = await supabaseClient
      .from("profiles")
      .select("restaurant_name")
      .eq("id", userId)
      .single();

    // Send email
    const emailResponse = await resend.emails.send({
      from: "Foto de Prato <noreply@fotodeprato.com>",
      to: [userData.user.email],
      subject: "✨ Sua foto foi otimizada com sucesso!",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h1 style="color: #2563eb;">Foto Processada com Sucesso! 🎉</h1>
          
          <p>Olá, ${profile?.restaurant_name || ""}!</p>
          
          <p>Sua foto <strong>"${photo.dish_name || "sem nome"}"</strong> foi otimizada com sucesso pela nossa IA!</p>
          
          <div style="background-color: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p style="margin: 0;"><strong>O que foi feito:</strong></p>
            <ul style="margin: 10px 0;">
              <li>✓ Iluminação profissional</li>
              <li>✓ Cores vibrantes e apetitosas</li>
              <li>✓ Detalhes realçados</li>
              <li>✓ Qualidade otimizada para redes sociais</li>
            </ul>
          </div>
          
          <p>Acesse seu dashboard para baixar a foto otimizada:</p>
          
          <a href="${Deno.env.get("SUPABASE_URL")?.replace("supabase.co", "lovable.app")}/dashboard" 
             style="display: inline-block; background-color: #2563eb; color: white; padding: 12px 24px; 
                    text-decoration: none; border-radius: 6px; margin: 20px 0;">
            Ver Minha Foto
          </a>
          
          <p style="color: #6b7280; font-size: 14px; margin-top: 30px;">
            Continue enviando suas fotos e destaque seu restaurante com imagens profissionais!
          </p>
        </div>
      `,
    });

    console.log("Photo processed email sent:", emailResponse);

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error sending photo processed email:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});