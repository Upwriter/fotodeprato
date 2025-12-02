import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Download, Trash2, Image as ImageIcon, Clock, CheckCircle, XCircle, Loader2, RotateCcw } from "lucide-react";
import { PhotoModal } from "./PhotoModal";
import { PhotoProcessingLoader } from "./PhotoProcessingLoader";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface Photo {
  id: string;
  original_url: string;
  optimized_url: string | null;
  dish_name: string | null;
  status: string;
  created_at: string;
  processing_error: string | null;
}

interface PhotoGalleryProps {
  photos: Photo[];
  onDelete: (photoId: string) => void;
  isDeleting: boolean;
  onRetry: (photoId: string) => void;
  isRetrying: boolean;
  userPlan?: string;
}

const StatusBadge = ({ status, error }: { status: string; error: string | null }) => {
  if (status === "completed") {
    return (
      <Badge variant="default" className="bg-secondary">
        <CheckCircle className="h-3 w-3 mr-1" />
        Concluído
      </Badge>
    );
  }
  if (status === "processing") {
    return (
      <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
        <Loader2 className="h-3 w-3 mr-1 animate-spin" />
        Processando...
      </Badge>
    );
  }
  if (status === "failed") {
    return (
      <Badge variant="destructive">
        <XCircle className="h-3 w-3 mr-1" />
        Falhou
      </Badge>
    );
  }
  return (
    <Badge variant="outline">
      <Clock className="h-3 w-3 mr-1" />
      Aguardando
    </Badge>
  );
};

export const PhotoGallery = ({ photos, onDelete, isDeleting, onRetry, isRetrying, userPlan }: PhotoGalleryProps) => {
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const [photoToDelete, setPhotoToDelete] = useState<string | null>(null);

  const handleDownload = async (url: string, fileName: string) => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const downloadUrl = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(downloadUrl);
    } catch (error) {
      console.error("Error downloading image:", error);
    }
  };

  if (photos.length === 0) {
    return (
      <Card className="shadow-card">
        <CardContent className="p-6 sm:p-12 text-center">
          <ImageIcon className="mx-auto h-12 w-12 sm:h-16 sm:w-16 text-muted-foreground mb-4" />
          <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-2">
            Nenhuma foto ainda
          </h3>
          <p className="text-sm sm:text-base text-muted-foreground">
            Envie sua primeira foto para começar a otimizar suas imagens
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="text-lg sm:text-xl">Suas Fotos Otimizadas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 grid-cols-2 sm:grid-cols-2 lg:grid-cols-3">
            {photos.map((photo) => (
              <div
                key={photo.id}
                className="group relative rounded-lg overflow-hidden border border-border bg-card cursor-pointer"
                onClick={() => setSelectedPhoto(photo)}
              >
                <div className="aspect-square relative">
                  <img
                    src={photo.optimized_url || photo.original_url}
                    alt={photo.dish_name || "Prato"}
                    className="w-full h-full object-cover transition-transform group-hover:scale-105"
                  />
                  {photo.status === "processing" && (
                    <PhotoProcessingLoader dishName={photo.dish_name || undefined} />
                  )}
                </div>
                <div className="p-2 sm:p-3 space-y-2">
                  <div className="flex items-start justify-between gap-1 sm:gap-2">
                    <h4 className="font-medium text-xs sm:text-sm text-foreground line-clamp-1">
                      {photo.dish_name || "Sem nome"}
                    </h4>
                    <StatusBadge status={photo.status} error={photo.processing_error} />
                  </div>
                  <div className="flex gap-1 sm:gap-2">
                    {photo.status === "completed" && photo.optimized_url && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 min-h-[44px] text-xs sm:text-sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDownload(
                            photo.optimized_url!,
                            `${photo.dish_name || "foto"}-otimizada.jpg`
                          );
                        }}
                      >
                        <Download className="h-3 w-3 sm:mr-1" />
                        <span className="hidden sm:inline">Baixar</span>
                      </Button>
                    )}
                    {photo.status === "failed" && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 min-h-[44px] text-xs"
                        onClick={(e) => {
                          e.stopPropagation();
                          onRetry(photo.id);
                        }}
                        disabled={isRetrying}
                      >
                        <RotateCcw className="h-3 w-3 sm:mr-1" />
                        <span className="hidden sm:inline">Tentar</span>
                      </Button>
                    )}
                    <Button
                      variant="destructive"
                      size="sm"
                      className="min-h-[44px] min-w-[44px]"
                      onClick={(e) => {
                        e.stopPropagation();
                        setPhotoToDelete(photo.id);
                      }}
                      disabled={isDeleting}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                  {photo.status === "failed" && photo.processing_error && (
                    <p className="text-xs text-destructive">{photo.processing_error}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {selectedPhoto && (
        <PhotoModal
          photo={selectedPhoto}
          isOpen={!!selectedPhoto}
          onClose={() => setSelectedPhoto(null)}
          onDownload={handleDownload}
          userPlan={userPlan}
        />
      )}

      <AlertDialog open={!!photoToDelete} onOpenChange={() => setPhotoToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirmar exclusão</AlertDialogTitle>
            <AlertDialogDescription>
              Tem certeza que deseja excluir esta foto? Esta ação não pode ser desfeita.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (photoToDelete) {
                  onDelete(photoToDelete);
                  setPhotoToDelete(null);
                }
              }}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Excluir
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};