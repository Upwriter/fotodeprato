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
import { Download, Sparkles, Copy, Check } from "lucide-react";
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
  const [captions, setCaptions] = useState<string[]>(combo.instagram_captions || []);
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

  const handleTextEditorExport = async (dataUrl: string) => {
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
          <div className="space-y-4">
            <InstagramTextEditor
              imageUrl={combo.combo_url!}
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
