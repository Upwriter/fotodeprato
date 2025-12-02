import { Card, CardContent } from "@/components/ui/card";
import { Target, Heart, Zap } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";

const Sobre = () => {
  const team = [
    {
      name: "Ana Silva",
      role: "CEO & Fundadora",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
      bio: "Ex-fotógrafa profissional com 15 anos de experiência em food styling."
    },
    {
      name: "Carlos Mendes",
      role: "CTO",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
      bio: "Especialista em IA e machine learning, apaixonado por gastronomia."
    },
    {
      name: "Marina Costa",
      role: "Head of Design",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
      bio: "Designer gráfica com expertise em identidade visual para restaurantes."
    },
    {
      name: "Pedro Santos",
      role: "Head of Product",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop",
      bio: "Product manager com background em tecnologia para o setor alimentício."
    }
  ];

  const values = [
    {
      icon: Target,
      title: "Qualidade Acima de Tudo",
      description: "Nosso compromisso é entregar fotos profissionais que realmente fazem diferença nas vendas dos nossos clientes."
    },
    {
      icon: Heart,
      title: "Paixão por Gastronomia",
      description: "Somos apaixonados por comida e entendemos a importância de apresentar cada prato da melhor forma possível."
    },
    {
      icon: Zap,
      title: "Inovação Contínua",
      description: "Estamos sempre evoluindo nossa tecnologia para oferecer os melhores resultados em otimização de imagens."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Sobre Nós - Foto de Prato"
        description="Conheça a história do Foto de Prato. Nascemos para democratizar a fotografia profissional de alimentos usando inteligência artificial."
        url="https://www.fotodeprato.com.br/sobre"
      />
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6">Nossa História</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Nascemos da frustração de ver restaurantes incríveis com fotos amadoras em seus cardápios.
            Sabíamos que a tecnologia poderia democratizar o acesso à fotografia profissional de alimentos.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto max-w-4xl">
          <div className="prose prose-lg mx-auto">
            <p className="text-lg text-muted-foreground mb-6">
              Em 2023, Ana Silva, uma fotógrafa profissional especializada em gastronomia, percebeu 
              que muitos restaurantes pequenos e médios não tinham recursos para investir em fotografia 
              profissional de seus pratos. Ao mesmo tempo, ela via o quanto isso impactava negativamente 
              nas vendas desses estabelecimentos.
            </p>
            <p className="text-lg text-muted-foreground mb-6">
              Juntamente com Carlos Mendes, um especialista em inteligência artificial, ela começou a 
              desenvolver uma solução: uma IA treinada especificamente para otimizar fotos de alimentos, 
              mantendo a autenticidade dos pratos enquanto aplicava técnicas profissionais de iluminação, 
              cor e composição.
            </p>
            <p className="text-lg text-muted-foreground mb-6">
              Após meses de desenvolvimento e testes com dezenas de restaurantes parceiros, nasceu o 
              Foto de Prato. Hoje, ajudamos centenas de estabelecimentos a apresentarem seus pratos 
              da melhor forma possível, democratizando o acesso à fotografia gastronômica profissional.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Nossos Valores</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="border-none shadow-lg">
                <CardContent className="pt-6 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">Nosso Time</h2>
          <p className="text-xl text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
            Uma equipe apaixonada por tecnologia e gastronomia, trabalhando para revolucionar 
            a fotografia de alimentos
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="border-none shadow-lg overflow-hidden">
                <div className="aspect-square overflow-hidden">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <CardContent className="pt-6">
                  <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                  <p className="text-primary font-semibold mb-3">{member.role}</p>
                  <p className="text-muted-foreground text-sm">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Sobre;
