import { useEffect, useState } from "react";
import { Smartphone, Download, CheckCircle2, Share } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const Instalar = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    // Check if already installed
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true);
    }

    // Check if iOS
    const iOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
    setIsIOS(iOS);

    // Capture the beforeinstallprompt event
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener('beforeinstallprompt', handler);

    return () => {
      window.removeEventListener('beforeinstallprompt', handler);
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;

    if (outcome === 'accepted') {
      setIsInstalled(true);
    }

    setDeferredPrompt(null);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <SEOHead
        title="Instalar App - Foto de Prato"
        description="Instale o app Foto de Prato no seu dispositivo para acesso rápido e recursos offline. Disponível para iOS, Android e desktop."
        url="https://www.fotodeprato.com.br/instalar"
      />
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8 sm:py-16 max-w-4xl">
        <div className="text-center mb-8 sm:mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4">
            Instale o App Foto de Prato
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Tenha acesso rápido e trabalhe offline com nosso aplicativo instalado
          </p>
        </div>

        {isInstalled ? (
          <Card className="mb-6 sm:mb-8 border-primary/20 bg-primary/5">
            <CardHeader>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
                <div>
                  <CardTitle className="text-lg sm:text-xl">App já instalado!</CardTitle>
                  <CardDescription className="text-sm sm:text-base">
                    O Foto de Prato já está instalado no seu dispositivo
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
          </Card>
        ) : (
          <div className="space-y-6 sm:space-y-8">
            {isIOS ? (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                    <Smartphone className="h-5 w-5 sm:h-6 sm:w-6" />
                    Como instalar no iOS (iPhone/iPad)
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 sm:space-y-6">
                  <div className="space-y-3 sm:space-y-4">
                    <div className="flex gap-3 sm:gap-4">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                        1
                      </div>
                      <div className="flex-1">
                        <p className="font-medium mb-1 text-sm sm:text-base">Abra o Safari</p>
                        <p className="text-xs sm:text-sm text-muted-foreground">
                          O app precisa ser instalado através do navegador Safari
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-3 sm:gap-4">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                        2
                      </div>
                      <div className="flex-1">
                        <p className="font-medium mb-1 text-sm sm:text-base flex items-center gap-2">
                          Toque no botão <Share className="h-4 w-4 sm:h-5 sm:w-5" /> Compartilhar
                        </p>
                        <p className="text-xs sm:text-sm text-muted-foreground">
                          Localizado na parte inferior (iPhone) ou superior (iPad) do navegador
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-3 sm:gap-4">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                        3
                      </div>
                      <div className="flex-1">
                        <p className="font-medium mb-1 text-sm sm:text-base">
                          Selecione "Adicionar à Tela Inicial"
                        </p>
                        <p className="text-xs sm:text-sm text-muted-foreground">
                          Role o menu até encontrar esta opção
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-3 sm:gap-4">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                        4
                      </div>
                      <div className="flex-1">
                        <p className="font-medium mb-1 text-sm sm:text-base">Confirme a instalação</p>
                        <p className="text-xs sm:text-sm text-muted-foreground">
                          O ícone do Foto de Prato aparecerá na sua tela inicial
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ) : deferredPrompt ? (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                    <Download className="h-5 w-5 sm:h-6 sm:w-6" />
                    Instalar Aplicativo
                  </CardTitle>
                  <CardDescription className="text-sm sm:text-base">
                    Clique no botão abaixo para instalar o Foto de Prato
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button 
                    onClick={handleInstall} 
                    size="lg" 
                    className="w-full h-12 sm:h-14 text-base sm:text-lg"
                  >
                    <Download className="mr-2 h-5 w-5 sm:h-6 sm:w-6" />
                    Instalar Agora
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                    <Smartphone className="h-5 w-5 sm:h-6 sm:w-6" />
                    Como instalar no Android/Desktop
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 sm:space-y-4">
                  <p className="text-sm sm:text-base text-muted-foreground">
                    Para instalar o app, procure pelo ícone de instalação na barra de endereço do seu navegador ou no menu de opções.
                  </p>
                  <div className="bg-muted p-3 sm:p-4 rounded-lg">
                    <p className="text-xs sm:text-sm font-medium mb-2">Navegadores compatíveis:</p>
                    <ul className="text-xs sm:text-sm space-y-1 text-muted-foreground">
                      <li>• Chrome: Menu → Instalar aplicativo</li>
                      <li>• Edge: Ícone de instalação na barra de endereço</li>
                      <li>• Opera: Menu → Instalar Foto de Prato</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            )}

            <Card>
              <CardHeader>
                <CardTitle className="text-lg sm:text-xl">Benefícios do App Instalado</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-5 w-5 sm:h-6 sm:w-6 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-sm sm:text-base">Acesso Rápido</p>
                      <p className="text-xs sm:text-sm text-muted-foreground">
                        Ícone na tela inicial do seu dispositivo
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-5 w-5 sm:h-6 sm:w-6 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-sm sm:text-base">Funciona Offline</p>
                      <p className="text-xs sm:text-sm text-muted-foreground">
                        Acesse suas fotos mesmo sem internet
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-5 w-5 sm:h-6 sm:w-6 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-sm sm:text-base">Mais Rápido</p>
                      <p className="text-xs sm:text-sm text-muted-foreground">
                        Carregamento instantâneo
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-5 w-5 sm:h-6 sm:w-6 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-sm sm:text-base">Experiência Nativa</p>
                      <p className="text-xs sm:text-sm text-muted-foreground">
                        Interface otimizada para seu dispositivo
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Instalar;
