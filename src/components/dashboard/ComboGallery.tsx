import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, Trash2, Layers, Loader2, CheckCircle, XCircle, Clock, RotateCcw } from "lucide-react";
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
import { ComboModal } from "./ComboModal";

interface Combo {
  id: string;
  combo_name: string | null;
  source_photo_ids: string[];
  combo_url: string | null;
  status: string;
  created_at: string;
  processing_error: string | null;
  instagram_captions?: string[] | null;
  instagram_optimized_url?: string | null;
}

interface ComboGalleryProps {
  combos: Combo[];
  onDelete: (comboId: string) => void;
  isDeleting: boolean;
  onRetry: (comboId: string) => void;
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
        Criando...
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

export const ComboGallery = ({ combos, onDelete, isDeleting, onRetry, isRetrying, userPlan }: ComboGalleryProps) => {
  const [comboToDelete, setComboToDelete] = useState<string | null>(null);
  const [selectedCombo, setSelectedCombo] = useState<Combo | null>(null);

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
      console.error("Error downloading combo:", error);
    }
  };

  if (combos.length === 0) {
    return (
      <Card className="shadow-card">
        <CardContent className="p-12 text-center">
          <Layers className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
          <h3 className="text-xl font-semibold text-foreground mb-2">
            Nenhum combo criado ainda
          </h3>
          <p className="text-muted-foreground">
            Crie seu primeiro combo combinando suas fotos otimizadas
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-card">
      <CardHeader>
        <CardTitle>Seus Combos</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {combos.map((combo) => (
            <div
              key={combo.id}
              className="group relative rounded-lg overflow-hidden border border-border bg-card cursor-pointer"
              onClick={() => combo.status === "completed" && combo.combo_url && setSelectedCombo(combo)}
            >
              <div className="aspect-square relative">
                {combo.combo_url ? (
                  <img
                    src={combo.combo_url}
                    alt={combo.combo_name || "Combo"}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-muted flex items-center justify-center">
                    <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                  </div>
                )}
              </div>
              <div className="p-3 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-medium text-sm text-foreground line-clamp-1">
                    {combo.combo_name || "Sem nome"}
                  </h4>
                  <StatusBadge status={combo.status} error={combo.processing_error} />
                </div>
                <p className="text-xs text-muted-foreground">
                  {combo.source_photo_ids.length} fotos combinadas
                </p>
                <div className="flex gap-2">
                  {combo.status === "completed" && combo.combo_url && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDownload(
                          combo.combo_url!,
                          `${combo.combo_name || "combo"}.jpg`
                        );
                      }}
                    >
                      <Download className="h-3 w-3 mr-1" />
                      Baixar
                    </Button>
                  )}
                  {combo.status === "failed" && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={(e) => {
                        e.stopPropagation();
                        onRetry(combo.id);
                      }}
                      disabled={isRetrying}
                    >
                      <RotateCcw className="h-3 w-3 mr-1" />
                      Tentar Novamente
                    </Button>
                  )}
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      setComboToDelete(combo.id);
                    }}
                    disabled={isDeleting}
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
                {combo.status === "failed" && combo.processing_error && (
                  <p className="text-xs text-destructive">{combo.processing_error}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>

      <AlertDialog open={!!comboToDelete} onOpenChange={() => setComboToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirmar exclusão</AlertDialogTitle>
            <AlertDialogDescription>
              Tem certeza que deseja excluir este combo? Esta ação não pode ser desfeita.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (comboToDelete) {
                  onDelete(comboToDelete);
                  setComboToDelete(null);
                }
              }}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Excluir
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {selectedCombo && (
        <ComboModal
          combo={selectedCombo}
          isOpen={!!selectedCombo}
          onClose={() => setSelectedCombo(null)}
          onDownload={handleDownload}
          userPlan={userPlan}
        />
      )}
    </Card>
  );
};