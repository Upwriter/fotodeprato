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
import { Download, Sparkles, Copy, Check, Loader } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { InstagramTemplateForm, InstagramTemplateData } from "./InstagramTemplateForm";
import { InstagramTextEditor } from "./InstagramTextEditor";
import { useIsMobile } from "@/hooks/use-mobile";

interface Photo {
  id: string;
  original_url: string;
  optimized_url: string | null;
  dish_name: string | null;
  status: string;
  instagram_captions?: string[] | null;
  instagram_optimized_url?: string | null;
}

interface PhotoModalProps {
  photo: Photo;
  isOpen: boolean;
  onClose: () => void;
  onDownload: (url: string, fileName: string) => void;
  userPlan?: string;
}

export const PhotoModal = ({ photo, isOpen, onClose, onDownload, userPlan }: PhotoModalProps) => {
  const { toast } = useToast();
  const isMobile = useIsMobile();
  const [isGeneratingCaptions, setIsGeneratingCaptions] = useState(false);
  const [captions, setCaptions] = useState<string[]>(photo.instagram_captions || []);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  
  // Instagram 3-step flow state
  const [instagramStep, setInstagramStep] = useState<"form" | "generating" | "editor">("form");
  const [templateData, setTemplateData] = useState<InstagramTemplateData | null>(null);
  const [preparedImageUrl, setPreparedImageUrl] = useState<string | null>(null);

  const generateCaptions = async () => {
    setIsGeneratingCaptions(true);
    try {
      const { data, error } = await supabase.functions.invoke("generate-instagram-captions", {
        body: {
          photoId: photo.id,
          dishName: photo.dish_name,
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

  const handleTemplateGenerate = async (formData: InstagramTemplateData) => {
    setTemplateData(formData);
    setInstagramStep("generating");
    
    try {
      const { data, error } = await supabase.functions.invoke("optimize-for-instagram", {
        body: {
          photoId: photo.id,
          imageUrl: photo.optimized_url || photo.original_url,
          templateData: {
            template: formData.template,
            // Don't send text data to AI - only template style
          },
        },
      });

      if (error) throw error;

      setPreparedImageUrl(data.instagram_optimized_url);
      setInstagramStep("editor");
      toast({
        title: "Imagem estilizada!",
        description: "Agora adicione os textos com precisão.",
      });
    } catch (error: any) {
      setInstagramStep("form");
      toast({
        title: "Erro ao preparar imagem",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const handleTextEditorExport = async (dataUrl: string) => {
    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = `${photo.dish_name || "foto"}-instagram.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast({
      title: "Imagem baixada!",
      description: "Sua foto Instagram está pronta para postar.",
    });
  };

  const handleBackToForm = () => {
    setInstagramStep("form");
    setPreparedImageUrl(null);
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
  
  if (photo.status !== "completed" || !photo.optimized_url) {
    const Content = (
      <>
        <div className="aspect-square rounded-lg overflow-hidden">
          <img
            src={photo.original_url}
            alt={photo.dish_name || "Original"}
            className="w-full h-full object-contain bg-muted"
          />
        </div>
      </>
    );

    if (isMobile) {
      return (
        <Drawer open={isOpen} onOpenChange={onClose}>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>{photo.dish_name || "Foto"}</DrawerTitle>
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
            <DialogTitle>{photo.dish_name || "Foto"}</DialogTitle>
          </DialogHeader>
          {Content}
        </DialogContent>
      </Dialog>
    );
  }

  const mainContent = (
    <Tabs defaultValue="comparison" className="w-full flex flex-col min-h-0 flex-1">
      <TabsList className="grid w-full grid-cols-3 sm:grid-cols-4 flex-shrink-0">
        <TabsTrigger value="comparison" className="text-xs sm:text-sm">Comparação</TabsTrigger>
        <TabsTrigger value="original" className="text-xs sm:text-sm">Original</TabsTrigger>
        <TabsTrigger value="optimized" className="text-xs sm:text-sm">Otimizada</TabsTrigger>
        {userPlan === "unlimited" && (
          <TabsTrigger value="instagram" className="text-xs sm:text-sm">Instagram</TabsTrigger>
        )}
      </TabsList>

      <TabsContent value="comparison" className="mt-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground text-center">Original</p>
            <div className="aspect-square rounded-lg overflow-hidden">
              <img
                src={photo.original_url}
                alt="Original"
                className="w-full h-full object-contain bg-muted"
              />
            </div>
          </div>
          <div className="space-y-2">
            <p className="text-sm font-medium text-primary text-center">Otimizada com IA</p>
            <div className="aspect-square rounded-lg overflow-hidden">
              <img
                src={photo.optimized_url}
                alt="Otimizada"
                className="w-full h-full object-contain bg-muted"
              />
            </div>
          </div>
        </div>
      </TabsContent>

      <TabsContent value="original" className="mt-4">
        <div className="aspect-video rounded-lg overflow-hidden">
          <img
            src={photo.original_url}
            alt="Original"
            className="w-full h-full object-contain bg-muted"
          />
        </div>
      </TabsContent>

      <TabsContent value="optimized" className="mt-4">
        <div className="aspect-video rounded-lg overflow-hidden">
          <img
            src={photo.optimized_url}
            alt="Otimizada"
            className="w-full h-full object-contain bg-muted"
          />
        </div>
      </TabsContent>

      {userPlan === "unlimited" && (
        <TabsContent value="instagram" className="mt-4 overflow-y-auto flex-1">
          {/* Step 1: Template Form */}
          {instagramStep === "form" && (
            <InstagramTemplateForm
              onGenerate={handleTemplateGenerate}
              isGenerating={false}
              dishName={photo.dish_name}
              photoUrl={photo.optimized_url || undefined}
            />
          )}

          {/* Step 2: Generating (AI processing) */}
          {instagramStep === "generating" && (
            <div className="flex flex-col items-center justify-center py-16 space-y-4">
              <Loader className="h-12 w-12 animate-spin text-primary" />
              <div className="text-center space-y-2">
                <h3 className="text-lg font-semibold">Aplicando estilo visual...</h3>
                <p className="text-sm text-muted-foreground">
                  A IA está gerando sua imagem no estilo "{templateData?.template}"
                </p>
              </div>
            </div>
          )}

          {/* Step 3: Text Editor */}
          {instagramStep === "editor" && preparedImageUrl && templateData && (
            <div className="space-y-4">
              <InstagramTextEditor
                imageUrl={preparedImageUrl}
                initialDishName={templateData.dishName}
                onExport={handleTextEditorExport}
                onBack={handleBackToForm}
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
              <span className="text-base">{photo.dish_name || "Foto"}</span>
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  onDownload(
                    photo.optimized_url!,
                    `${photo.dish_name || "foto"}-otimizada.jpg`
                  )
                }
                className="min-h-[44px]"
              >
                <Download className="h-4 w-4 mr-2" />
                Baixar Otimizada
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
            <span>{photo.dish_name || "Foto"}</span>
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                onDownload(
                  photo.optimized_url!,
                  `${photo.dish_name || "foto"}-otimizada.jpg`
                )
              }
            >
              <Download className="h-4 w-4 mr-2" />
              Baixar Otimizada
            </Button>
          </DialogTitle>
        </DialogHeader>
        {mainContent}
      </DialogContent>
    </Dialog>
  );
};
