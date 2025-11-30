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

const PLAN_LIMITS: Record<string, number> = {
  free: 2,
  starter: 10,
  pro: 20,
  unlimited: 999,
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
    );

    // Find profiles with renewal dates in 3 days
    const threeDaysFromNow = new Date();
    threeDaysFromNow.setDate(threeDaysFromNow.getDate() + 3);
    threeDaysFromNow.setHours(0, 0, 0, 0);

    const threeDaysEnd = new Date(threeDaysFromNow);
    threeDaysEnd.setHours(23, 59, 59, 999);

    const { data: profiles, error: profilesError } = await supabaseClient
      .from("profiles")
      .select("*")
      .gte("plan_renew_date", threeDaysFromNow.toISOString())
      .lte("plan_renew_date", threeDaysEnd.toISOString());

    if (profilesError) throw profilesError;

    console.log(`Found ${profiles?.length || 0} profiles with renewal in 3 days`);

    const emailPromises = (profiles || []).map(async (profile) => {
      try {
        // Get user email
        const { data: userData, error: userError } = await supabaseClient.auth.admin.getUserById(profile.id);
        if (userError || !userData.user?.email) {
          console.error(`User not found for profile ${profile.id}`);
          return;
        }

        const planName = PLAN_NAMES[profile.plan] || profile.plan;
        const planLimit = PLAN_LIMITS[profile.plan] || 0;
        const remainingPhotos = planLimit - profile.photos_used_this_month;

        // Send email
        await resend.emails.send({
          from: "Foto de Prato <noreply@fotodeprato.com>",
          to: [userData.user.email],
          subject: "🔄 Seu plano será renovado em 3 dias",
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
              <h1 style="color: #2563eb;">Renovação do Plano em 3 Dias 🔄</h1>
              
              <p>Olá, ${profile.restaurant_name}!</p>
              
              <p>Seu plano <strong>${planName}</strong> será renovado automaticamente em 3 dias 
                 (${new Date(profile.plan_renew_date).toLocaleDateString("pt-BR")}).</p>
              
              <div style="background-color: #dbeafe; padding: 20px; border-radius: 8px; margin: 20px 0;">
                <h3 style="margin-top: 0; color: #1e40af;">Resumo do Mês Atual</h3>
                <p><strong>Fotos processadas:</strong> ${profile.photos_used_this_month} de ${planLimit}</p>
                <p><strong>Fotos restantes:</strong> ${remainingPhotos}</p>
                <p><strong>Indicações feitas:</strong> ${profile.referrals_made}</p>
              </div>
              
              <p>Após a renovação, seu contador será zerado e você terá novamente:</p>
              <ul>
                <li>✓ ${planLimit} fotos mensais</li>
                ${profile.plan === "pro" || profile.plan === "unlimited" ? "<li>✓ Fundos personalizados com IA</li>" : ""}
                ${profile.plan === "unlimited" ? "<li>✓ Legendas para Instagram com IA</li>" : ""}
                ${profile.plan === "unlimited" ? "<li>✓ Versão 1080x1080 para redes sociais</li>" : ""}
              </ul>
              
              ${profile.plan === "free" ? `
              <div style="background-color: #fef3c7; padding: 20px; border-radius: 8px; margin: 20px 0;">
                <h3 style="margin-top: 0; color: #92400e;">Que tal fazer upgrade?</h3>
                <p>Com planos pagos você terá acesso a recursos exclusivos:</p>
                <ul>
                  <li>Mais fotos por mês</li>
                  <li>Fundos personalizados com IA</li>
                  <li>Legendas para Instagram</li>
                  <li>Otimização para redes sociais</li>
                </ul>
                <a href="${Deno.env.get("SUPABASE_URL")?.replace("supabase.co", "lovable.app")}/planos" 
                   style="display: inline-block; background-color: #2563eb; color: white; padding: 12px 24px; 
                          text-decoration: none; border-radius: 6px; margin: 10px 0;">
                  Ver Planos
                </a>
              </div>
              ` : ""}
              
              <p style="color: #6b7280; font-size: 14px; margin-top: 30px;">
                Continue criando fotos incríveis para seu restaurante!
              </p>
            </div>
          `,
        });

        console.log(`Renewal reminder sent to ${userData.user.email}`);
      } catch (error) {
        console.error(`Error sending email to profile ${profile.id}:`, error);
      }
    });

    await Promise.all(emailPromises);

    return new Response(
      JSON.stringify({ 
        success: true, 
        emailsSent: profiles?.length || 0 
      }), {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("Error in send-renewal-reminder-emails:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});