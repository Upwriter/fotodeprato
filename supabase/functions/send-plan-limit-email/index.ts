import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { Resend } from "https://esm.sh/resend@4.0.0";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.7.1";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const PLAN_NAMES: Record<string, string> = {
  free: "Gratuito",
  starter: "Starter",
  pro: "Pro",
  unlimited: "Ilimitado",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { userId } = await req.json();

    if (!userId) {
      return new Response(
        JSON.stringify({ error: "userId is required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const supabaseClient = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
    );

    // Get user email and profile
    const { data: userData, error: userError } = await supabaseClient.auth.admin.getUserById(userId);
    if (userError || !userData.user?.email) throw new Error("User not found");

    const { data: profile, error: profileError } = await supabaseClient
      .from("profiles")
      .select("*")
      .eq("id", userId)
      .single();

    if (profileError) throw profileError;

    const planName = PLAN_NAMES[profile.plan] || profile.plan;

    // Send email
    const emailResponse = await resend.emails.send({
      from: "Foto de Prato <noreply@fotodeprato.com>",
      to: [userData.user.email],
      subject: "⚠️ Limite do seu plano atingido",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h1 style="color: #f59e0b;">Limite do Plano Atingido ⚠️</h1>
          
          <p>Olá, ${profile.restaurant_name}!</p>
          
          <p>Você atingiu o limite de fotos do seu plano <strong>${planName}</strong> para este mês.</p>
          
          <div style="background-color: #fef3c7; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #f59e0b;">
            <p style="margin: 0;"><strong>Fotos utilizadas:</strong> ${profile.photos_used_this_month}</p>
            <p style="margin: 10px 0 0 0; color: #92400e;">
              ${profile.plan !== "unlimited" ? "Para continuar processando fotos, faça upgrade do seu plano!" : ""}
            </p>
          </div>
          
          ${profile.plan !== "unlimited" ? `
          <p>Com um plano superior você terá:</p>
          <ul>
            <li>✓ Mais fotos por mês</li>
            <li>✓ Acesso a recursos premium (fundos personalizados, legendas IA)</li>
            <li>✓ Suporte prioritário</li>
            <li>✓ Otimização para Instagram</li>
          </ul>
          
          <a href="${Deno.env.get("SUPABASE_URL")?.replace("supabase.co", "lovable.app")}/planos" 
             style="display: inline-block; background-color: #2563eb; color: white; padding: 12px 24px; 
                    text-decoration: none; border-radius: 6px; margin: 20px 0;">
            Ver Planos
          </a>
          ` : ""}
          
          <p style="color: #6b7280; font-size: 14px; margin-top: 30px;">
            Seu limite será renovado automaticamente no dia ${new Date(profile.plan_renew_date).toLocaleDateString("pt-BR")}.
          </p>
        </div>
      `,
    });

    console.log("Plan limit email sent:", emailResponse);

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error sending plan limit email:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});