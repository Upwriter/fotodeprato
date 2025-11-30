import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface Photo {
  id: string;
  original_url: string;
  optimized_url: string | null;
  dish_name: string | null;
  status: string;
}

interface PhotoModalProps {
  photo: Photo;
  isOpen: boolean;
  onClose: () => void;
  onDownload: (url: string, fileName: string) => void;
}

export const PhotoModal = ({ photo, isOpen, onClose, onDownload }: PhotoModalProps) => {
  if (photo.status !== "completed" || !photo.optimized_url) {
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>{photo.dish_name || "Foto"}</DialogTitle>
          </DialogHeader>
          <div className="aspect-square rounded-lg overflow-hidden">
            <img
              src={photo.original_url}
              alt={photo.dish_name || "Original"}
              className="w-full h-full object-contain bg-muted"
            />
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl">
        <DialogHeader>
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

        <Tabs defaultValue="comparison" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="comparison">Comparação</TabsTrigger>
            <TabsTrigger value="original">Original</TabsTrigger>
            <TabsTrigger value="optimized">Otimizada</TabsTrigger>
          </TabsList>

          <TabsContent value="comparison" className="mt-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground text-center">
                  Original
                </p>
                <div className="aspect-square rounded-lg overflow-hidden">
                  <img
                    src={photo.original_url}
                    alt="Original"
                    className="w-full h-full object-contain bg-muted"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium text-primary text-center">
                  Otimizada com IA
                </p>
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
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};