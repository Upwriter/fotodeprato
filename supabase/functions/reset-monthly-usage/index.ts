import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.57.2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const logStep = (step: string, details?: any) => {
  const detailsStr = details ? ` - ${JSON.stringify(details)}` : '';
  console.log(`[RESET-MONTHLY-USAGE] ${step}${detailsStr}`);
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  const supabaseClient = createClient(
    Deno.env.get("SUPABASE_URL") ?? "",
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
    { auth: { persistSession: false } }
  );

  try {
    logStep("Monthly reset function started", { 
      timestamp: new Date().toISOString() 
    });

    // Get all profiles that need reset
    const { data: profiles, error: fetchError } = await supabaseClient
      .from("profiles")
      .select("id, plan, plan_renew_date, photos_used_this_month");

    if (fetchError) {
      logStep("Error fetching profiles", { error: fetchError });
      throw fetchError;
    }

    logStep("Profiles fetched", { count: profiles?.length || 0 });

    // Reset photos_used_this_month and update plan_renew_date for all users
    const nextMonth = new Date();
    nextMonth.setMonth(nextMonth.getMonth() + 1);
    nextMonth.setDate(1);
    nextMonth.setHours(0, 0, 0, 0);

    const { error: updateError } = await supabaseClient
      .from("profiles")
      .update({
        photos_used_this_month: 0,
        plan_renew_date: nextMonth.toISOString(),
      })
      .neq("plan", "unlimited"); // Don't update unlimited users' renew date unnecessarily

    if (updateError) {
      logStep("Error updating profiles", { error: updateError });
      throw updateError;
    }

    logStep("Monthly reset completed successfully", {
      profilesUpdated: profiles?.length || 0,
      nextResetDate: nextMonth.toISOString(),
    });

    return new Response(JSON.stringify({
      success: true,
      message: "Monthly usage reset completed",
      profilesUpdated: profiles?.length || 0,
      nextResetDate: nextMonth.toISOString(),
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    logStep("ERROR", { message: errorMessage });
    return new Response(JSON.stringify({
      success: false,
      error: errorMessage,
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
});
