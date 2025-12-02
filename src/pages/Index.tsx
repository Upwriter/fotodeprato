import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Camera, Sparkles, TrendingUp, Clock, CheckCircle, ArrowRight, Palette, Layers, Instagram, PenTool, Quote, Star, User } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import heroFood from "@/assets/hero-food.jpg";
import beforeImage from "@/assets/before.jpg";
import afterImage from "@/assets/after.jpg";
import photographerFood from "@/assets/photographer-food.jpg";

const Index = () => {
  const benefits = [
    {
      icon: TrendingUp,
      title: "Aumento de 30-50% nas Vendas",
      description: "Fotos profissionais comprovadamente aumentam as vendas dos pratos em seu cardápio."
    },
    {
      icon: Sparkles,
      title: "IA Especializada em Gastronomia",
      description: "Nossa IA é treinada especificamente para fotografia de alimentos, mantendo a autenticidade do prato."
    },
    {
      icon: Clock,
      title: "Resultados em Minutos",
      description: "Otimização rápida e profissional, sem necessidade de fotógrafo ou estúdio."
    },
    {
      icon: Camera,
      title: "Mantém a Autenticidade",
      description: "Não adicionamos nem removemos ingredientes - apenas otimizamos o que já existe."
    }
  ];

  const features = [
    "Otimização de iluminação e cor",
    "Ajuste profissional de nitidez e textura",
    "Realce de cores naturais dos alimentos",
    "Remoção de imperfeições da foto",
    "Opção de substituição de fundo",
    "Download em alta resolução"
  ];

  const steps = [
    {
      number: "01",
      title: "Cadastre-se",
      description: "Crie sua conta gratuita em menos de 1 minuto"
    },
    {
      number: "02",
      title: "Faça Upload",
      description: "Envie as fotos do seu cardápio"
    },
    {
      number: "03",
      title: "Configure",
      description: "Escolha o estilo da sua culinária e preferências"
    },
    {
      number: "04",
      title: "Baixe",
      description: "Receba fotos profissionais prontas para uso"
    }
  ];

  const testimonials = [
    {
      name: "Carlos Mendes",
      restaurant: "Burger House - São Paulo",
      text: "Nossas vendas no iFood aumentaram 40% no primeiro mês. As fotos ficam tão profissionais que os clientes comentam que o prato chega igual à foto!",
      rating: 5
    },
    {
      name: "Mariana Tanaka",
      restaurant: "Sushi Premium - Rio de Janeiro",
      text: "Economizamos R$2.000 por mês que gastávamos com fotógrafo. A IA captura perfeitamente os detalhes dos pratos japoneses.",
      rating: 5
    },
    {
      name: "Roberto Silva",
      restaurant: "Pizzaria Napoli - Curitiba",
      text: "O recurso de combos é incrível! Montei promoções visuais que aumentaram nosso ticket médio em 25%.",
      rating: 5
    },
    {
      name: "Fernanda Costa",
      restaurant: "Doce Sabor - Belo Horizonte",
      text: "As legendas com IA economizam pelo menos 1 hora por dia nas postagens do Instagram. Nosso engajamento triplicou!",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Foto de Prato - Otimização Profissional de Fotos de Cardápio com IA"
        description="Transforme fotos de cardápio em imagens profissionais que aumentam suas vendas em até 50%. IA especializada em fotografia gastronômica para restaurantes e delivery."
        url="https://www.fotodeprato.com.br/"
      />
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 sm:pt-32 pb-12 sm:pb-20 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-center">
            <div className="space-y-4 sm:space-y-6 animate-in fade-in slide-in-from-left duration-700">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Transforme Fotos de Cardápio em{" "}
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Vendas Reais
                </span>
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-muted-foreground">
                IA especializada em fotografia gastronômica que aumenta suas vendas em até 50%.
                Sem alterar seus pratos, apenas otimizando a qualidade visual.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <Button size="lg" asChild className="text-base sm:text-lg h-12 sm:h-auto w-full sm:w-auto">
                  <Link to="/auth">
                    Começar Agora <ArrowRight className="ml-2" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="text-base sm:text-lg h-12 sm:h-auto w-full sm:w-auto">
                  <a href="#como-funciona">Veja Como Funciona</a>
                </Button>
              </div>
            </div>
            <div className="relative animate-in fade-in slide-in-from-right duration-700">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src={heroFood} 
                  alt="Foto profissional de hambúrguer gourmet" 
                  className="w-full h-auto"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-primary text-primary-foreground p-3 sm:p-4 rounded-lg shadow-xl">
                <p className="text-xl sm:text-2xl font-bold">+50%</p>
                <p className="text-xs sm:text-sm">Aumento em vendas</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Before/After Section */}
      <section className="py-12 sm:py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">Veja a Diferença</h2>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground">
              A mesma foto, transformada por nossa IA especializada
            </p>
          </div>
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              <div className="space-y-4">
                <div className="relative">
                  <img 
                    src={beforeImage} 
                    alt="Foto antes da otimização" 
                    className="w-full rounded-2xl shadow-2xl"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 sm:top-4 sm:left-4 bg-destructive text-destructive-foreground px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg font-bold text-sm sm:text-base">
                    ANTES
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="relative">
                  <img 
                    src={afterImage} 
                    alt="Foto depois da otimização com Foto de Prato" 
                    className="w-full rounded-2xl shadow-2xl"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 sm:top-4 sm:left-4 bg-secondary text-secondary-foreground px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg font-bold text-sm sm:text-base">
                    DEPOIS
                  </div>
                </div>
              </div>
            </div>
            <div className="text-center mt-8 sm:mt-12">
              <Button size="lg" variant="outline" asChild className="w-full sm:w-auto h-12 sm:h-auto">
                <Link to="/catalogo">
                  Ver Mais Exemplos <ArrowRight className="ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="como-funciona" className="py-12 sm:py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">Como Funciona</h2>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground">
              4 passos simples para fotos profissionais
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            {steps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-primary to-secondary text-primary-foreground text-2xl sm:text-3xl font-bold flex items-center justify-center mx-auto mb-3 sm:mb-4">
                  {step.number}
                </div>
                <h3 className="text-lg sm:text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-sm sm:text-base text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
          
          {/* Video demonstrativo - estilo VSL */}
          <div className="mt-12 max-w-4xl mx-auto">
            <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl bg-muted">
              <iframe
                src="https://www.youtube.com/embed/OCJTBTfjuhM?controls=0&modestbranding=1&rel=0&showinfo=0&iv_load_policy=3"
                className="w-full h-full"
                title="Como usar o Foto de Prato"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <p className="text-center text-muted-foreground mt-4">
              Veja na prática como transformar suas fotos em menos de 1 minuto
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-12 sm:py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">Por Que Foto de Prato?</h2>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Tecnologia de ponta desenvolvida especificamente para fotografia gastronômica
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {benefits.map((benefit, index) => (
              <Card key={index} className="border-none shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="pt-6">
                  <benefit.icon className="w-10 h-10 sm:w-12 sm:h-12 text-primary mb-3 sm:mb-4" />
                  <h3 className="text-lg sm:text-xl font-bold mb-2">{benefit.title}</h3>
                  <p className="text-sm sm:text-base text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 sm:py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
                Recursos Profissionais, Simplicidade Total
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground mb-6 sm:mb-8">
                Nossa IA aplica técnicas avançadas de fotografia profissional automaticamente,
                garantindo que cada prato tenha o melhor visual possível.
              </p>
              <div className="space-y-3 sm:space-y-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-2 sm:gap-3">
                    <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-secondary flex-shrink-0 mt-1" />
                    <p className="text-sm sm:text-base md:text-lg">{feature}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-2xl h-full">
              <img 
                src={photographerFood} 
                alt="Fotógrafo profissional tirando foto de prato gourmet" 
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Exclusive Features Section */}
      <section className="py-12 sm:py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">Mais que Fotos Bonitas</h2>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Recursos exclusivos para transformar suas fotos em ferramentas de marketing
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 max-w-4xl mx-auto">
            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow bg-gradient-to-br from-primary/5 to-primary/10">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Palette className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold mb-2">Troque o Fundo Instantaneamente</h3>
                    <p className="text-sm sm:text-base text-muted-foreground">
                      Escolha entre fundos profissionais como madeira rústica, mármore branco ou concreto para destacar seus pratos sem precisar de estúdio fotográfico.
                    </p>
                    <Badge variant="outline" className="mt-3">Plano Pro</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow bg-gradient-to-br from-primary/5 to-primary/10">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Layers className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold mb-2">Crie Combos Irresistíveis</h3>
                    <p className="text-sm sm:text-base text-muted-foreground">
                      Junte vários pratos em uma única foto profissional. Perfeito para promoções e cardápios digitais que vendem mais.
                    </p>
                    <Badge variant="outline" className="mt-3">Plano Pro</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow bg-gradient-to-br from-secondary/5 to-secondary/10">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <Instagram className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold mb-2">Pronto para Instagram</h3>
                    <p className="text-sm sm:text-base text-muted-foreground">
                      Fotos otimizadas no formato 1080x1080px com sua logo, preços e textos personalizados. Arte pronta para postar!
                    </p>
                    <Badge variant="outline" className="mt-3 border-secondary text-secondary">Plano Ilimitado</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow bg-gradient-to-br from-secondary/5 to-secondary/10">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <PenTool className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold mb-2">Legendas com IA</h3>
                    <p className="text-sm sm:text-base text-muted-foreground">
                      Legendas criativas geradas automaticamente para suas postagens. Economize tempo e aumente o engajamento.
                    </p>
                    <Badge variant="outline" className="mt-3 border-secondary text-secondary">Plano Ilimitado</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-12 sm:py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">O Que Nossos Clientes Dizem</h2>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Restaurantes que já transformaram suas vendas com Foto de Prato
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-none shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                      <User className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div>
                      <p className="font-bold text-sm sm:text-base">{testimonial.name}</p>
                      <p className="text-xs sm:text-sm text-muted-foreground">{testimonial.restaurant}</p>
                    </div>
                  </div>
                  <div className="flex gap-0.5 mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <div className="relative">
                    <Quote className="w-6 h-6 text-primary/20 absolute -top-1 -left-1" />
                    <p className="text-sm sm:text-base text-muted-foreground pl-4">
                      {testimonial.text}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-12 sm:py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">Planos Para Todos os Tamanhos</h2>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground">
              Escolha o plano ideal para o seu restaurante
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-12">
            <Card className="relative border-2 hover:shadow-xl transition-shadow">
              <CardContent className="pt-6">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold mb-2">Free</h3>
                  <div className="mb-4">
                    <span className="text-4xl font-bold">Grátis</span>
                  </div>
                  <p className="text-muted-foreground font-semibold">2 fotos/mês</p>
                </div>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    Download das fotos
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    Referral: +1 foto por indicação
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    Máximo de 3 referrals
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="relative border-2 hover:shadow-xl transition-shadow">
              <CardContent className="pt-6">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold mb-2">Starter</h3>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-primary">R$ 14,90</span>
                    <span className="text-muted-foreground">/mês</span>
                  </div>
                  <p className="text-muted-foreground font-semibold">10 fotos/mês</p>
                </div>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    Tudo do plano Free
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    Download das fotos
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    10 fotos do cardápio
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="relative border-2 border-primary shadow-xl">
              <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary">
                Mais Popular
              </Badge>
              <CardContent className="pt-6">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold mb-2">Pro</h3>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-primary">R$ 24,90</span>
                    <span className="text-muted-foreground">/mês</span>
                  </div>
                  <p className="text-muted-foreground font-semibold">20 créditos/mês</p>
                </div>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    Tudo do plano Starter
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    Mudar o fundo da foto
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    Criar combos
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    20 créditos compartilhados
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="relative border-2 hover:shadow-xl transition-shadow">
              <CardContent className="pt-6">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold mb-2">Ilimitado</h3>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-primary">R$ 69,90</span>
                    <span className="text-muted-foreground">/mês</span>
                  </div>
                  <p className="text-muted-foreground font-semibold">Fotos ilimitadas</p>
                </div>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    Tudo do plano Pro
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    Fotos ilimitadas
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    Combos ilimitados
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    Foto para Instagram
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    Legenda pronta
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
          <div className="text-center">
            <Button size="lg" asChild className="text-base sm:text-lg w-full sm:w-auto h-12 sm:h-auto">
              <Link to="/planos">
                Ver Todos os Planos <ArrowRight className="ml-2" />
              </Link>
            </Button>
            <p className="text-xs sm:text-sm text-muted-foreground mt-4">
              Comece com o plano Free - sem cartão de crédito
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-20 px-4 bg-gradient-to-r from-primary to-secondary text-primary-foreground">
        <div className="container mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
            Pronto Para Aumentar Suas Vendas?
          </h2>
          <p className="text-base sm:text-lg md:text-xl mb-6 sm:mb-8 opacity-90 max-w-2xl mx-auto">
            Junte-se a centenas de restaurantes que já transformaram seus cardápios
            e aumentaram suas vendas com Foto de Prato.
          </p>
          <Button size="lg" variant="secondary" asChild className="text-base sm:text-lg w-full sm:w-auto h-12 sm:h-auto">
            <Link to="/auth">
              Começar Gratuitamente <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
