import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Gift, Copy, Share2, CheckCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface ReferralCardProps {
  referralCode: string;
  referralsMade: number;
}

export const ReferralCard = ({ referralCode, referralsMade }: ReferralCardProps) => {
  const [copied, setCopied] = useState(false);
  const maxReferrals = 3;
  const referralUrl = `${window.location.origin}/referral/${referralCode}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(referralUrl);
      setCopied(true);
      toast.success("Link copiado!", {
        description: "Compartilhe com seus amigos"
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      toast.error("Erro ao copiar link");
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Foto de Prato - Transforme fotos do seu cardápio",
          text: "Use meu código e ganhe fotos grátis com IA profissional!",
          url: referralUrl,
        });
      } catch (error) {
        // User cancelled share or error occurred
        console.log("Share cancelled or failed");
      }
    } else {
      handleCopyLink();
    }
  };

  return (
    <Card className="shadow-card border-primary/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Gift className="h-5 w-5 text-primary" />
          Indique e Ganhe
        </CardTitle>
        <CardDescription>
          Compartilhe seu código e ganhe +1 foto bônus para cada amigo que se cadastrar
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-muted-foreground">Seu código:</span>
            <span className="text-sm font-semibold text-primary">
              {referralsMade}/{maxReferrals} indicações
            </span>
          </div>
          <div className="font-mono text-2xl font-bold text-primary text-center py-2">
            {referralCode}
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-muted-foreground">
            Link de indicação:
          </label>
          <div className="flex gap-2">
            <Input
              value={referralUrl}
              readOnly
              className="font-mono text-sm"
              onClick={(e) => e.currentTarget.select()}
            />
            <Button
              variant="outline"
              size="icon"
              onClick={handleCopyLink}
              className="shrink-0"
            >
              {copied ? (
                <CheckCircle className="h-4 w-4 text-green-500" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>

        <div className="flex gap-2">
          <Button onClick={handleCopyLink} variant="outline" className="flex-1">
            <Copy className="mr-2 h-4 w-4" />
            Copiar Link
          </Button>
          <Button onClick={handleShare} className="flex-1">
            <Share2 className="mr-2 h-4 w-4" />
            Compartilhar
          </Button>
        </div>

        {referralsMade >= maxReferrals && (
          <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3">
            <p className="text-sm text-center text-green-700 dark:text-green-400">
              🎉 Parabéns! Você atingiu o limite máximo de indicações e ganhou +3 fotos bônus!
            </p>
          </div>
        )}

        <div className="bg-muted rounded-lg p-3 text-xs text-muted-foreground space-y-1">
          <p>📱 <strong>Como funciona:</strong></p>
          <ul className="list-disc list-inside space-y-1 ml-2">
            <li>Compartilhe seu código com amigos restaurantes</li>
            <li>Quando eles criarem uma conta, você ganha +1 foto bônus/mês</li>
            <li>Limite máximo: 3 indicações (total de 5 fotos/mês no plano Free)</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
};
