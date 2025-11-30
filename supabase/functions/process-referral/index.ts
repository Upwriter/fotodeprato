import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.57.2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const logStep = (step: string, details?: any) => {
  const detailsStr = details ? ` - ${JSON.stringify(details)}` : '';
  console.log(`[PROCESS-REFERRAL] ${step}${detailsStr}`);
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
    logStep("Function started");

    const { referralCode, newUserId } = await req.json();
    
    if (!referralCode || !newUserId) {
      throw new Error("Referral code and new user ID are required");
    }

    logStep("Processing referral", { referralCode, newUserId });

    // Find the referrer by referral code
    const { data: referrer, error: referrerError } = await supabaseClient
      .from("profiles")
      .select("id, referrals_made")
      .eq("referral_code", referralCode)
      .single();

    if (referrerError || !referrer) {
      logStep("Referrer not found", { error: referrerError });
      throw new Error("Invalid referral code");
    }

    logStep("Referrer found", { referrerId: referrer.id, currentReferrals: referrer.referrals_made });

    // Check if referrer has reached the limit
    if (referrer.referrals_made >= 3) {
      logStep("Referral limit reached");
      return new Response(JSON.stringify({ 
        success: false, 
        message: "Referrer has reached the maximum number of referrals" 
      }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 400,
      });
    }

    // Check if new user is trying to refer themselves
    if (referrer.id === newUserId) {
      logStep("Self-referral attempt blocked");
      return new Response(JSON.stringify({ 
        success: false, 
        message: "Cannot refer yourself" 
      }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 400,
      });
    }

    // Check if new user already has a referrer
    const { data: newUser, error: newUserError } = await supabaseClient
      .from("profiles")
      .select("referred_by")
      .eq("id", newUserId)
      .single();

    if (newUserError) {
      logStep("Error fetching new user", { error: newUserError });
      throw new Error("Error processing referral");
    }

    if (newUser.referred_by) {
      logStep("User already has a referrer");
      return new Response(JSON.stringify({ 
        success: false, 
        message: "User already has a referrer" 
      }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 400,
      });
    }

    // Update new user's referred_by field
    const { error: updateUserError } = await supabaseClient
      .from("profiles")
      .update({ referred_by: referrer.id })
      .eq("id", newUserId);

    if (updateUserError) {
      logStep("Error updating new user", { error: updateUserError });
      throw new Error("Error processing referral");
    }

    // Increment referrer's referrals_made count
    const { error: updateReferrerError } = await supabaseClient
      .from("profiles")
      .update({ referrals_made: referrer.referrals_made + 1 })
      .eq("id", referrer.id);

    if (updateReferrerError) {
      logStep("Error updating referrer", { error: updateReferrerError });
      throw new Error("Error processing referral");
    }

    logStep("Referral processed successfully", { 
      referrerId: referrer.id, 
      newReferralsCount: referrer.referrals_made + 1 
    });

    return new Response(JSON.stringify({ 
      success: true,
      message: "Referral processed successfully",
      referralsCount: referrer.referrals_made + 1
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    logStep("ERROR", { message: errorMessage });
    return new Response(JSON.stringify({ 
      success: false,
      error: errorMessage 
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
});
