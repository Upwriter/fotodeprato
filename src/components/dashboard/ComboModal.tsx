import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { Download, Sparkles, Copy, Check, ArrowRight } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { InstagramTextEditor } from "./InstagramTextEditor";
import { useIsMobile } from "@/hooks/use-mobile";

interface Combo {
  id: string;
  combo_name: string | null;
  combo_url: string | null;
  status: string;
  instagram_captions?: string[] | null;
  instagram_optimized_url?: string | null;
}

interface ComboModalProps {
  combo: Combo;
  isOpen: boolean;
  onClose: () => void;
  onDownload: (url: string, fileName: string) => void;
  userPlan?: string;
}

export const ComboModal = ({ combo, isOpen, onClose, onDownload, userPlan }: ComboModalProps) => {
  const { toast } = useToast();
  const isMobile = useIsMobile();
  const [isGeneratingCaptions, setIsGeneratingCaptions] = useState(false);
  const [isPreparingImage, setIsPreparingImage] = useState(false);
  const [captions, setCaptions] = useState<string[]>(combo.instagram_captions || []);
  const [preparedImageUrl, setPreparedImageUrl] = useState<string | null>(null);
  const [showTextEditor, setShowTextEditor] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const generateCaptions = async () => {
    setIsGeneratingCaptions(true);
    try {
      const { data, error } = await supabase.functions.invoke("generate-instagram-captions", {
        body: {
          photoId: combo.id,
          dishName: combo.combo_name,
        },
      });

      if (error) throw error;

      setCaptions(data.captions);
      toast({
        title: "Legendas geradas!",
        description: "Suas legendas para Instagram estão prontas.",
      });
    } catch (error: any) {
      toast({
        title: "Erro ao gerar legendas",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsGeneratingCaptions(false);
    }
  };

  const prepareImageForInstagram = async () => {
    setIsPreparingImage(true);
    try {
      const { data, error } = await supabase.functions.invoke("optimize-for-instagram", {
        body: {
          comboId: combo.id,
          imageUrl: combo.combo_url,
        },
      });

      if (error) throw error;

      setPreparedImageUrl(data.instagram_optimized_url);
      setShowTextEditor(true);
      toast({
        title: "Imagem preparada!",
        description: "Agora personalize os textos da sua foto.",
      });
    } catch (error: any) {
      toast({
        title: "Erro ao preparar imagem",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsPreparingImage(false);
    }
  };

  const handleTextEditorExport = async (dataUrl: string) => {
    // Convert data URL to blob and download
    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = `${combo.combo_name || "combo"}-instagram.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast({
      title: "Imagem baixada!",
      description: "Sua foto Instagram está pronta para postar.",
    });
  };

  const copyCaption = (caption: string, index: number) => {
    navigator.clipboard.writeText(caption);
    setCopiedIndex(index);
    toast({
      title: "Legenda copiada!",
      description: "Cole no Instagram quando postar sua foto.",
    });
    setTimeout(() => setCopiedIndex(null), 2000);
  };
  
  if (!combo.combo_url) {
    const Content = (
      <div className="aspect-square rounded-lg overflow-hidden bg-muted flex items-center justify-center">
        <p className="text-muted-foreground">Combo ainda não está pronto</p>
      </div>
    );

    if (isMobile) {
      return (
        <Drawer open={isOpen} onOpenChange={onClose}>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>{combo.combo_name || "Combo"}</DrawerTitle>
            </DrawerHeader>
            <div className="px-4 pb-4">
              {Content}
            </div>
          </DrawerContent>
        </Drawer>
      );
    }

    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>{combo.combo_name || "Combo"}</DialogTitle>
          </DialogHeader>
          {Content}
        </DialogContent>
      </Dialog>
    );
  }

  const mainContent = (
    <Tabs defaultValue="view" className="w-full flex flex-col min-h-0 flex-1">
      <TabsList className="grid w-full grid-cols-2 flex-shrink-0">
        <TabsTrigger value="view" className="text-xs sm:text-sm">Visualizar</TabsTrigger>
        {userPlan === "unlimited" && (
          <TabsTrigger value="instagram" className="text-xs sm:text-sm">Instagram</TabsTrigger>
        )}
      </TabsList>

      <TabsContent value="view" className="mt-4">
        <div className="aspect-square rounded-lg overflow-hidden">
          <img
            src={combo.combo_url}
            alt={combo.combo_name || "Combo"}
            className="w-full h-full object-cover bg-muted"
          />
        </div>
      </TabsContent>

      {userPlan === "unlimited" && (
        <TabsContent value="instagram" className="mt-4 overflow-y-auto flex-1">
          {showTextEditor && preparedImageUrl ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm sm:text-base font-semibold">Editor de Texto Instagram</h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowTextEditor(false)}
                >
                  ← Voltar
                </Button>
              </div>
              <InstagramTextEditor
                imageUrl={preparedImageUrl}
                initialDishName={combo.combo_name}
                onExport={handleTextEditorExport}
              />
              
              {/* Captions Section below editor */}
              <div className="space-y-2 pt-4 border-t">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold">Legendas IA</h4>
                  {!captions.length && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={generateCaptions}
                      disabled={isGeneratingCaptions}
                    >
                      <Sparkles className="h-3 w-3 mr-1" />
                      {isGeneratingCaptions ? "Gerando..." : "Gerar"}
                    </Button>
                  )}
                </div>

                {captions.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {captions.map((caption, index) => (
                      <div
                        key={index}
                        className="p-2 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className="flex-1 whitespace-pre-wrap text-xs">{caption}</p>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => copyCaption(caption, index)}
                            className="flex-shrink-0 h-6 w-6 p-0"
                          >
                            {copiedIndex === index ? (
                              <Check className="h-3 w-3" />
                            ) : (
                              <Copy className="h-3 w-3" />
                            )}
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-muted-foreground text-center py-3">
                    Gere legendas criativas para o Instagram
                  </p>
                )}
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 space-y-6">
              <div className="text-center space-y-2">
                <div className="w-20 h-20 mx-auto bg-primary/10 rounded-full flex items-center justify-center">
                  <Sparkles className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-lg font-semibold">Criar Post Instagram</h3>
                <p className="text-sm text-muted-foreground max-w-md">
                  A IA vai preparar seu combo no formato 1080×1080px, depois você adiciona textos com tipografia, cores e posição personalizadas.
                </p>
              </div>
              
              <div className="flex flex-col items-center gap-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-bold">1</span>
                  <span>IA otimiza a imagem</span>
                </div>
                <ArrowRight className="h-4 w-4 rotate-90" />
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-bold">2</span>
                  <span>Você adiciona os textos (100% precisos)</span>
                </div>
              </div>

              <Button
                size="lg"
                onClick={prepareImageForInstagram}
                disabled={isPreparingImage}
                className="min-w-[200px]"
              >
                <Sparkles className="h-4 w-4 mr-2" />
                {isPreparingImage ? "Preparando..." : "Começar"}
              </Button>
            </div>
          )}
        </TabsContent>
      )}
    </Tabs>
  );

  if (isMobile) {
    return (
      <Drawer open={isOpen} onOpenChange={onClose}>
        <DrawerContent className="max-h-[95vh]">
          <DrawerHeader className="flex-shrink-0">
            <DrawerTitle className="flex flex-col gap-2">
              <span className="text-base">{combo.combo_name || "Combo"}</span>
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  onDownload(
                    combo.combo_url!,
                    `${combo.combo_name || "combo"}.jpg`
                  )
                }
                className="min-h-[44px]"
              >
                <Download className="h-4 w-4 mr-2" />
                Baixar Combo
              </Button>
            </DrawerTitle>
          </DrawerHeader>
          <div className="px-4 pb-4 overflow-y-auto flex-1">
            {mainContent}
          </div>
        </DrawerContent>
      </Drawer>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] flex flex-col">
        <DialogHeader className="flex-shrink-0">
          <DialogTitle className="flex items-center justify-between">
            <span>{combo.combo_name || "Combo"}</span>
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                onDownload(
                  combo.combo_url!,
                  `${combo.combo_name || "combo"}.jpg`
                )
              }
            >
              <Download className="h-4 w-4 mr-2" />
              Baixar Combo
            </Button>
          </DialogTitle>
        </DialogHeader>
        {mainContent}
      </DialogContent>
    </Dialog>
  );
};
