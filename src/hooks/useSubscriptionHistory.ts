import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";

interface SubscriptionHistory {
  id: string;
  plan_name: string;
  status: string;
  created: string;
  current_period_end: string;
}

export const useSubscriptionHistory = () => {
  const { user } = useAuth();

  const subscriptionHistoryQuery = useQuery({
    queryKey: ["subscription-history", user?.id],
    queryFn: async () => {
      if (!user?.email) return [];

      const { data, error } = await supabase.functions.invoke("get-subscription-history", {
        body: { email: user.email },
      });

      if (error) throw error;
      return data.subscriptions as SubscriptionHistory[];
    },
    enabled: !!user,
  });

  return {
    subscriptionHistory: subscriptionHistoryQuery.data ?? [],
    isLoading: subscriptionHistoryQuery.isLoading,
  };
};