import { Check, Download, ImagePlus, Instagram, Users, Sparkles, Infinity, Loader2, Layers } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import { useState } from "react";

const PRICE_IDS: Record<string, string> = {
  starter: "price_1SZHhvG41LcApAexEEA6LARA",
  pro: "price_1SZHiSG41LcApAexJ61P0TKx",
  unlimited: "price_1SZcgiG41LcApAex4XQXAoen",
};

const Planos = () => {
  const { user, session } = useAuth();
  const navigate = useNavigate();
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);

  const handleCheckout = async (planId: string) => {
    if (!user) {
      toast.error("Você precisa estar logado para assinar");
      navigate("/auth");
      return;
    }

    if (!session) {
      toast.error("Sessão inválida");
      return;
    }

    setLoadingPlan(planId);

    try {
      const priceId = PRICE_IDS[planId];
      
      const { data, error } = await supabase.functions.invoke("create-checkout", {
        body: { priceId },
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });

      if (error) throw error;

      if (data?.url) {
        window.open(data.url, "_blank");
      }
    } catch (error) {
      console.error("Error creating checkout:", error);
      toast.error("Erro ao criar checkout");
    } finally {
      setLoadingPlan(null);
    }
  };

  const plans = [
    {
      id: "free",
      name: "Free",
      price: "Grátis",
      priceValue: 0,
      photos: "2 fotos/mês",
      features: [
        { icon: Download, text: "Download das fotos" },
        { icon: Users, text: "Referral: +1 foto por indicação" },
        { icon: Check, text: "Máximo de 3 referrals" },
      ],
      cta: "Começar Grátis",
      popular: false,
    },
    {
      id: "starter",
      name: "Starter",
      price: "R$ 14,90",
      priceValue: 14.9,
      period: "/mês",
      photos: "10 fotos/mês",
      features: [
        { icon: Check, text: "Tudo do plano Free" },
        { icon: Download, text: "Download das fotos" },
        { icon: ImagePlus, text: "10 fotos do cardápio" },
      ],
      cta: "Assinar Starter",
      popular: false,
    },
    {
      id: "pro",
      name: "Pro",
      price: "R$ 24,90",
      priceValue: 24.9,
      period: "/mês",
      photos: "20 créditos/mês",
      features: [
        { icon: Check, text: "Tudo do plano Starter" },
        { icon: Sparkles, text: "Mudar o fundo da foto" },
        { icon: Layers, text: "Criar combos de fotos" },
        { icon: ImagePlus, text: "20 créditos (fotos + combos)" },
      ],
      cta: "Assinar Pro",
      popular: true,
    },
    {
      id: "unlimited",
      name: "Ilimitado",
      price: "R$ 69,90",
      priceValue: 69.9,
      period: "/mês",
      photos: "Fotos ilimitadas",
      features: [
        { icon: Check, text: "Tudo do plano Pro" },
        { icon: Infinity, text: "Fotos ilimitadas" },
        { icon: Layers, text: "Combos ilimitados" },
        { icon: Instagram, text: "Adicionar logo nas fotos" },
        { icon: Sparkles, text: "Legendas com IA para SEO" },
      ],
      cta: "Assinar Ilimitado",
      popular: false,
    },
  ];

  const faqs = [
    {
      question: "Posso cancelar minha assinatura a qualquer momento?",
      answer: "Sim! Você pode cancelar sua assinatura quando quiser, sem multas ou taxas de cancelamento. Seu plano permanecerá ativo até o final do período pago.",
    },
    {
      question: "Como funciona o sistema de indicação (referral) no plano Free?",
      answer: "No plano Free, você pode indicar amigos e ganhar +1 foto adicional por mês para cada indicação bem-sucedida. O limite é de 3 indicações durante toda a vida útil da sua conta, totalizando até 5 fotos/mês (2 base + 3 referrals).",
    },
    {
      question: "Como funciona o sistema de créditos no plano Pro?",
      answer: "O plano Pro oferece 20 créditos mensais compartilhados que podem ser usados livremente para fotos otimizadas OU combos. Cada foto = 1 crédito. Cada combo = 1 crédito. Fotos novas enviadas durante a criação de combo também consomem créditos. Exemplo: 15 fotos + 5 combos = 20 créditos.",
    },
    {
      question: "O que acontece se eu atingir o limite de créditos do meu plano?",
      answer: "Se você atingir o limite mensal de créditos, precisará aguardar até o próximo ciclo de renovação ou fazer upgrade para um plano superior para continuar criando fotos e combos.",
    },
    {
      question: "Posso fazer upgrade ou downgrade de plano?",
      answer: "Sim! Você pode fazer upgrade a qualquer momento e as mudanças serão aplicadas imediatamente. Para downgrade, as alterações entrarão em vigor no próximo ciclo de cobrança.",
    },
    {
      question: "Como funciona a função de foto para Instagram?",
      answer: "No plano Ilimitado, você pode adicionar o logo do seu restaurante nas fotos otimizadas (escolhendo tamanho e posição) e gerar legendas criativas otimizadas para SEO do Instagram automaticamente com IA.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <SEOHead
        title="Planos e Preços - Foto de Prato"
        description="Escolha o plano ideal para seu restaurante. De grátis a ilimitado, temos opções para todos os tamanhos de negócio. Comece a otimizar suas fotos hoje."
        url="https://www.fotodeprato.com.br/planos"
      />
      <Header />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-12 sm:py-16 md:py-24">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Escolha o Plano Ideal para Seu Restaurante
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground">
              Transforme as fotos do seu cardápio com inteligência artificial e atraia mais clientes
            </p>
          </div>

          {/* Plans Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12 sm:mb-16">
            {plans.map((plan) => (
              <Card 
                key={plan.name} 
                className={`relative transition-all duration-300 hover:scale-105 hover:shadow-lg ${
                  plan.popular ? 'border-primary shadow-xl' : ''
                }`}
              >
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground">
                    Mais Popular
                  </Badge>
                )}
                
                <CardHeader className="text-center pb-4">
                  <CardTitle className="text-xl sm:text-2xl mb-2">{plan.name}</CardTitle>
                  <div className="mb-2">
                    <span className="text-3xl sm:text-4xl font-bold text-primary">{plan.price}</span>
                    {plan.period && <span className="text-sm sm:text-base text-muted-foreground">{plan.period}</span>}
                  </div>
                  <CardDescription className="font-semibold text-sm sm:text-base">
                    {plan.photos}
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-2 sm:space-y-3">
                  {plan.features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <feature.icon className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-sm">{feature.text}</span>
                    </div>
                  ))}
                </CardContent>

                <CardFooter>
                  {plan.id === "free" ? (
                    <Button 
                      className="w-full min-h-[48px]"
                      variant="outline"
                      asChild
                    >
                      <Link to="/auth">{plan.cta}</Link>
                    </Button>
                  ) : (
                    <Button 
                      className="w-full min-h-[48px]"
                      variant={plan.popular ? "default" : "outline"}
                      onClick={() => handleCheckout(plan.id)}
                      disabled={loadingPlan === plan.id}
                    >
                      {loadingPlan === plan.id ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Processando...
                        </>
                      ) : (
                        plan.cta
                      )}
                    </Button>
                  )}
                </CardFooter>
              </Card>
            ))}
          </div>

          {/* FAQ Section */}
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6 sm:mb-8">Perguntas Frequentes</h2>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* CTA Final */}
          <div className="text-center mt-12 sm:mt-16">
            <h3 className="text-xl sm:text-2xl font-bold mb-4">Pronto para transformar suas fotos?</h3>
            <Button size="lg" className="text-base sm:text-lg px-6 sm:px-8 min-h-[48px]" asChild>
              <Link to="/auth">Comece Grátis Agora</Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Planos;
