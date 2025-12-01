import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_ANON_KEY") ?? ""
    );

    // Get the user from the authorization header
    const authHeader = req.headers.get("authorization");
    if (!authHeader) {
      return new Response(JSON.stringify({ error: "No authorization header" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const { data: { user }, error: authError } = await supabase.auth.getUser(
      authHeader.replace("Bearer ", "")
    );

    if (authError || !user) {
      console.error("Auth error:", authError);
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Check if user is admin by email
    if (user.email !== "contato@upwriter.com.br") {
      console.log("Non-admin user attempted access:", user.email);
      return new Response(JSON.stringify({ error: "Forbidden - Admin access only" }), {
        status: 403,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Create admin client to bypass RLS for role verification
    const supabaseAdmin = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
    );

    // Verify the user has admin role in the database using admin client
    const { data: roleData } = await supabaseAdmin
      .from("user_roles")
      .select("role")
      .eq("user_id", user.id)
      .eq("role", "admin")
      .single();

    if (!roleData) {
      console.log("User email is admin but no role in database");
      return new Response(JSON.stringify({ error: "Forbidden - Admin role not found" }), {
        status: 403,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    console.log("Admin access granted to:", user.email);

    // Fetch all profiles with their photo counts
    const { data: profiles, error: profilesError } = await supabaseAdmin
      .from("profiles")
      .select("id, plan, photos_used_this_month, referrals_made, created_at");

    if (profilesError) {
      throw profilesError;
    }

    // Fetch all photos
    const { data: photos, error: photosError } = await supabaseAdmin
      .from("photos")
      .select("id, status, created_at");

    if (photosError) {
      throw photosError;
    }

    const { data: { users }, error: usersError } = await supabaseAdmin.auth.admin.listUsers();

    if (usersError) {
      throw usersError;
    }

    // Create a map of user_id to email
    const userEmailMap = new Map(users.map(u => [u.id, u.email]));

    // Calculate statistics by plan
    const planStats: Record<string, { count: number; total_photos: number; avg_photos: number }> = {
      free: { count: 0, total_photos: 0, avg_photos: 0 },
      starter: { count: 0, total_photos: 0, avg_photos: 0 },
      pro: { count: 0, total_photos: 0, avg_photos: 0 },
      unlimited: { count: 0, total_photos: 0, avg_photos: 0 },
    };

    profiles?.forEach((profile) => {
      const plan = profile.plan as keyof typeof planStats;
      if (planStats[plan]) {
        planStats[plan].count++;
        planStats[plan].total_photos += profile.photos_used_this_month || 0;
      }
    });

    // Calculate averages
    Object.keys(planStats).forEach((plan) => {
      const stats = planStats[plan];
      stats.avg_photos = stats.count > 0 ? stats.total_photos / stats.count : 0;
    });

    // Photo statistics
    const photosByStatus = {
      pending: photos?.filter((p) => p.status === "pending").length || 0,
      processing: photos?.filter((p) => p.status === "processing").length || 0,
      completed: photos?.filter((p) => p.status === "completed").length || 0,
      failed: photos?.filter((p) => p.status === "failed").length || 0,
    };

    const totalPhotos = photos?.length || 0;
    const completedPhotos = photosByStatus.completed;

    // Estimated costs (adjust these values based on your actual Lovable AI pricing)
    const estimatedCostPerPhoto = 0.02; // $0.02 per photo processed
    const totalEstimatedCost = completedPhotos * estimatedCostPerPhoto;

    // Get user list with details
    const userList = profiles?.map((profile) => ({
      id: profile.id,
      email: userEmailMap.get(profile.id) || "Unknown",
      plan: profile.plan,
      photos_used: profile.photos_used_this_month,
      referrals_made: profile.referrals_made,
      created_at: profile.created_at,
    })) || [];

    const paidUsers = profiles?.filter((p) => p.plan !== "free").length || 0;

    const result = {
      users: {
        total: profiles?.length || 0,
        free: planStats.free.count,
        paid: paidUsers,
        by_plan: planStats,
      },
      photos: {
        total: totalPhotos,
        by_status: photosByStatus,
        completed: completedPhotos,
      },
      costs: {
        estimated_per_photo: estimatedCostPerPhoto,
        total_estimated: totalEstimatedCost,
      },
      user_list: userList,
    };

    return new Response(JSON.stringify(result), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error in admin-stats function:", error);
    const errorMessage = error instanceof Error ? error.message : "Internal server error";
    return new Response(
      JSON.stringify({ error: errorMessage }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
