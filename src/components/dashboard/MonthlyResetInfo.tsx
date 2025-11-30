import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Info } from "lucide-react";

interface MonthlyResetInfoProps {
  planRenewDate: string;
}

export const MonthlyResetInfo = ({ planRenewDate }: MonthlyResetInfoProps) => {
  const renewDate = new Date(planRenewDate);
  const today = new Date();
  const daysUntilReset = Math.ceil((renewDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

  return (
    <Card className="bg-gradient-to-r from-primary/5 to-secondary/5 border-primary/20">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium flex items-center gap-2">
          <Calendar className="h-4 w-4 text-primary" />
          Próximo Reset Mensal
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-primary">
              {renewDate.toLocaleDateString("pt-BR", { day: "2-digit", month: "long" })}
            </span>
          </div>
          <p className="text-sm text-muted-foreground flex items-start gap-1">
            <Info className="h-3 w-3 shrink-0 mt-0.5" />
            <span>
              {daysUntilReset > 0 
                ? `Faltam ${daysUntilReset} ${daysUntilReset === 1 ? 'dia' : 'dias'} para seu contador de fotos resetar`
                : "Seu contador será resetado em breve"
              }
            </span>
          </p>
        </div>
      </CardContent>
    </Card>
  );
};
