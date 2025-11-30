import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Crown, Calendar, Users } from "lucide-react";
import { Link } from "react-router-dom";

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
  const limit = PLAN_LIMITS[plan] || 0;
  const isUnlimited = plan === "unlimited";
  const percentage = isUnlimited ? 100 : Math.min((photosUsed / limit) * 100, 100);
  const maxReferrals = 3;
  const bonusPhotos = Math.min(referralsMade, maxReferrals);

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card className="shadow-card">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Plano Atual</CardTitle>
          <Crown className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">{PLAN_NAMES[plan]}</div>
          {plan !== "unlimited" && (
            <Button asChild variant="link" className="p-0 h-auto text-sm mt-2">
              <Link to="/planos">Fazer upgrade</Link>
            </Button>
          )}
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

      <Card className="shadow-card">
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