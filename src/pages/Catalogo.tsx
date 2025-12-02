import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowLeft } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import burger1Before from "@/assets/catalogo/burger1-before.png";
import burger1After from "@/assets/catalogo/burger1-after.png";
import comboBefore from "@/assets/catalogo/combo-before.png";
import comboAfter from "@/assets/catalogo/combo-after.png";
import burger2Before1 from "@/assets/catalogo/burger2-before-1.png";
import burger2Before2 from "@/assets/catalogo/burger2-before-2.png";
import burger2After from "@/assets/catalogo/burger2-after.png";

const Catalogo = () => {
  const examples = [
    {
      before: burger1Before,
      after: burger1After,
      title: "Hambúrguer Gourmet",
      description: "Iluminação profissional e cores vibrantes"
    },
    {
      before: comboBefore,
      after: comboAfter,
      title: "Combo Completo",
      description: "Realce de texturas e apresentação premium"
    },
    {
      before: burger2Before1,
      beforeAlt: burger2Before2,
      after: burger2After,
      title: "Hambúrguer com Batata",
      description: "Transformação completa com fundo profissional"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Catálogo de Resultados - Antes e Depois - Foto de Prato"
        description="Veja exemplos reais de fotos de cardápio antes e depois da otimização com nossa IA. Resultados impressionantes que aumentam vendas."
        url="https://www.fotodeprato.com.br/catalogo"
      />
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-12 px-4">
        <div className="container mx-auto text-center">
          <div className="inline-flex items-center gap-2 mb-6">
            <Link to="/" className="text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <span className="text-muted-foreground">Voltar</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-in fade-in slide-in-from-bottom duration-700">
            Galeria de{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Resultados Reais
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Veja como nossa IA transforma fotos comuns em imagens profissionais que vendem
          </p>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-7xl space-y-24">
          {examples.map((example, index) => (
            <div key={index} className="space-y-8">
              <div className="text-center">
                <h2 className="text-3xl font-bold mb-2">{example.title}</h2>
                <p className="text-muted-foreground">{example.description}</p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8 items-center">
                {/* Before */}
                <div className="space-y-4">
                  <div className="relative group">
                    <img 
                      src={example.before} 
                      alt={`${example.title} - Antes da otimização`}
                      className="w-full rounded-2xl shadow-2xl transition-transform group-hover:scale-[1.02]"
                    />
                    <div className="absolute top-4 left-4 bg-destructive text-destructive-foreground px-6 py-3 rounded-lg font-bold text-lg shadow-lg">
                      ANTES
                    </div>
                  </div>
                  {example.beforeAlt && (
                    <div className="relative">
                      <img 
                        src={example.beforeAlt} 
                        alt={`${example.title} - Antes (alternativo)`}
                        className="w-full rounded-2xl shadow-lg"
                      />
                    </div>
                  )}
                </div>

                {/* Arrow */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 z-10">
                  <div className="bg-background border-4 border-primary rounded-full p-4 shadow-xl">
                    <ArrowRight className="w-8 h-8 text-primary" />
                  </div>
                </div>

                {/* After */}
                <div className="relative group">
                  <img 
                    src={example.after} 
                    alt={`${example.title} - Depois da otimização com Foto de Prato`}
                    className="w-full rounded-2xl shadow-2xl transition-transform group-hover:scale-[1.02]"
                  />
                  <div className="absolute top-4 left-4 bg-secondary text-secondary-foreground px-6 py-3 rounded-lg font-bold text-lg shadow-lg">
                    DEPOIS
                  </div>
                  <div className="absolute bottom-4 right-4 bg-primary text-primary-foreground px-4 py-2 rounded-lg shadow-lg">
                    <span className="font-bold">✨ IA Otimizada</span>
                  </div>
                </div>
              </div>

              {index < examples.length - 1 && (
                <div className="border-t border-border/50 pt-8"></div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary to-secondary text-primary-foreground">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            Quer Resultados Como Estes?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Comece agora mesmo e transforme as fotos do seu cardápio em imagens que vendem
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild className="text-lg">
              <Link to="/auth">
                Começar Gratuitamente <ArrowRight className="ml-2" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="text-lg border-2 border-primary-foreground/20 bg-transparent hover:bg-primary-foreground/10">
              <Link to="/planos">
                Ver Planos
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Catalogo;
