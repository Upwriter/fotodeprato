import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Crown, Calendar, Users, Settings, Loader2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import { useState } from "react";

interface StatsCardsProps {
  plan: string;
  photosUsed: number;
  planRenewDate: string;
  referralsMade: number;
}

const PLAN_LIMITS: Record<string, number> = {
  free: 2,
  starter: 10,
  pro: 20,
  unlimited: 999,
};

const PLAN_NAMES: Record<string, string> = {
  free: "Gratuito",
  starter: "Starter",
  pro: "Pro",
  unlimited: "Ilimitado",
};

export const StatsCards = ({ plan, photosUsed, planRenewDate, referralsMade }: StatsCardsProps) => {
  const { session } = useAuth();
  const navigate = useNavigate();
  const [loadingPortal, setLoadingPortal] = useState(false);
  
  const limit = PLAN_LIMITS[plan] || 0;
  const isUnlimited = plan === "unlimited";
  const percentage = isUnlimited ? 100 : Math.min((photosUsed / limit) * 100, 100);
  const maxReferrals = 3;
  const bonusPhotos = Math.min(referralsMade, maxReferrals);

  const handleManageSubscription = async () => {
    if (!session) {
      toast.error("Sessão inválida");
      return;
    }

    setLoadingPortal(true);

    try {
      const { data, error } = await supabase.functions.invoke("customer-portal", {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });

      if (error) throw error;

      if (data?.url) {
        window.open(data.url, "_blank");
      }
    } catch (error) {
      console.error("Error opening customer portal:", error);
      toast.error("Erro ao abrir portal de assinatura");
    } finally {
      setLoadingPortal(false);
    }
  };

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card className="shadow-card">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Plano Atual</CardTitle>
          <Crown className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">{PLAN_NAMES[plan]}</div>
          <div className="flex gap-2 mt-3">
            {plan !== "unlimited" && (
              <Button asChild variant="outline" size="sm" className="flex-1">
                <Link to="/planos">Upgrade</Link>
              </Button>
            )}
            {plan !== "free" && (
              <Button 
                variant="outline" 
                size="sm" 
                className="flex-1"
                onClick={handleManageSubscription}
                disabled={loadingPortal}
              >
                {loadingPortal ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <Settings className="mr-1 h-3 w-3" />
                    Gerenciar
                  </>
                )}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-card">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Fotos Este Mês</CardTitle>
          <Calendar className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground mb-2">
            {photosUsed}/{isUnlimited ? "∞" : limit + bonusPhotos}
          </div>
          {!isUnlimited && (
            <Progress value={percentage} className="h-2" />
          )}
          {plan === "free" && bonusPhotos > 0 && (
            <p className="text-xs text-muted-foreground mt-2">
              +{bonusPhotos} bônus de referrals
            </p>
          )}
        </CardContent>
      </Card>

      <Card className={`shadow-card ${plan === "free" ? "hidden lg:block" : ""}`}>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            {plan === "free" ? "Referrals" : "Renovação"}
          </CardTitle>
          {plan === "free" ? (
            <Users className="h-4 w-4 text-muted-foreground" />
          ) : (
            <Calendar className="h-4 w-4 text-muted-foreground" />
          )}
        </CardHeader>
        <CardContent>
          {plan === "free" ? (
            <>
              <div className="text-2xl font-bold text-foreground">
                {referralsMade}/{maxReferrals}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Ganhe +1 foto por indicação
              </p>
            </>
          ) : (
            <div className="text-2xl font-bold text-foreground">
              {new Date(planRenewDate).toLocaleDateString("pt-BR")}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};