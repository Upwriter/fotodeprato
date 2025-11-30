import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Gift, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useAuth } from "@/contexts/AuthContext";
import logo from "@/assets/logo.png";

const Referral = () => {
  const { code } = useParams<{ code: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [isValidCode, setIsValidCode] = useState<boolean | null>(null);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    // Store referral code in sessionStorage for after signup
    if (code) {
      sessionStorage.setItem("referral_code", code);
      setIsValidCode(true);
    } else {
      setIsValidCode(false);
    }
    setIsChecking(false);
  }, [code]);

  useEffect(() => {
    // If user is already logged in, redirect to dashboard
    if (user && code) {
      navigate("/dashboard");
    }
  }, [user, code, navigate]);

  if (isChecking) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </main>
        <Footer />
      </div>
    );
  }

  if (!isValidCode || !code) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center p-4">
          <Card className="w-full max-w-md">
            <CardHeader className="text-center">
              <AlertCircle className="h-12 w-12 text-destructive mx-auto mb-4" />
              <CardTitle>Código Inválido</CardTitle>
              <CardDescription>
                Este link de indicação não é válido ou expirou.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <Button asChild className="w-full">
                <Link to="/auth">Criar Conta</Link>
              </Button>
            </CardContent>
          </Card>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 flex items-center justify-center p-4 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="w-full max-w-2xl space-y-8">
          <div className="text-center">
            <img src={logo} alt="Foto de Prato" className="h-20 mx-auto mb-6" />
            <Gift className="h-16 w-16 text-primary mx-auto mb-4" />
            <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Você Foi Indicado!
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Alguém especial te convidou para experimentar o Foto de Prato
            </p>
          </div>

          <Card className="border-primary/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-primary" />
                Bônus de Indicação Válido
              </CardTitle>
              <CardDescription>
                Código: <span className="font-mono font-bold text-foreground">{code}</span>
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <Alert className="border-primary/20 bg-primary/5">
                <Gift className="h-4 w-4" />
                <AlertDescription>
                  <strong>Benefício para quem te indicou:</strong> Ao criar sua conta, 
                  a pessoa que te indicou ganha +1 foto bônus por mês!
                </AlertDescription>
              </Alert>

              <div className="space-y-4">
                <h3 className="font-semibold">O que você vai ganhar:</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span>2 fotos gratuitas por mês com otimização IA profissional</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span>Transformação automática de fotos do seu cardápio</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span>Você também pode indicar amigos e ganhar até +3 fotos bônus</span>
                  </li>
                </ul>
              </div>

              <Button asChild className="w-full" size="lg">
                <Link to="/auth">
                  Criar Minha Conta Grátis
                </Link>
              </Button>

              <p className="text-xs text-center text-muted-foreground">
                Ao criar sua conta, você aceita nossos termos e condições
              </p>
            </CardContent>
          </Card>

          <div className="text-center">
            <Link to="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Saber mais sobre o Foto de Prato →
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Referral;
