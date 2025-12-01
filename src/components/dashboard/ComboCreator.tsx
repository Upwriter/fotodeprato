import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Layers, Loader2, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface Photo {
  id: string;
  original_url: string;
  optimized_url: string | null;
  dish_name: string | null;
  status: string;
}

interface ComboCreatorProps {
  photos: Photo[];
  onCreateCombo: (params: { photoIds: string[]; comboName: string }) => Promise<void>;
  isCreating: boolean;
}

export const ComboCreator = ({ photos, onCreateCombo, isCreating }: ComboCreatorProps) => {
  const [selectedPhotoIds, setSelectedPhotoIds] = useState<string[]>([]);
  const [comboName, setComboName] = useState("");

  const completedPhotos = photos.filter(p => p.status === "completed");

  const togglePhotoSelection = (photoId: string) => {
    setSelectedPhotoIds(prev => {
      if (prev.includes(photoId)) {
        return prev.filter(id => id !== photoId);
      }
      if (prev.length >= 5) {
        return prev;
      }
      return [...prev, photoId];
    });
  };

  const handleCreateCombo = async () => {
    if (selectedPhotoIds.length < 2) return;
    if (!comboName.trim()) {
      return;
    }

    await onCreateCombo({ photoIds: selectedPhotoIds, comboName: comboName.trim() });
    setSelectedPhotoIds([]);
    setComboName("");
  };

  const canCreate = selectedPhotoIds.length >= 2 && selectedPhotoIds.length <= 5 && comboName.trim();

  return (
    <Card className="shadow-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Layers className="h-5 w-5" />
          Criar Combo
        </CardTitle>
        <CardDescription>
          Combine de 2 a 5 fotos otimizadas em uma única composição profissional
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="combo-name">Nome do Combo</Label>
          <Input
            id="combo-name"
            placeholder="Ex: Combo X-Burger"
            value={comboName}
            onChange={(e) => setComboName(e.target.value)}
            disabled={isCreating}
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label>Selecione as fotos ({selectedPhotoIds.length}/5)</Label>
            {selectedPhotoIds.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedPhotoIds([])}
                disabled={isCreating}
              >
                Limpar seleção
              </Button>
            )}
          </div>

          {completedPhotos.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-8">
              Você precisa ter pelo menos 2 fotos otimizadas para criar um combo
            </p>
          ) : (
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
              {completedPhotos.map((photo) => {
                const isSelected = selectedPhotoIds.includes(photo.id);
                const isDisabled = !isSelected && selectedPhotoIds.length >= 5;

                return (
                  <div
                    key={photo.id}
                    className={`relative aspect-square rounded-lg overflow-hidden border-2 cursor-pointer transition-all ${
                      isSelected 
                        ? "border-primary ring-2 ring-primary ring-offset-2" 
                        : isDisabled
                        ? "border-border opacity-50 cursor-not-allowed"
                        : "border-border hover:border-primary/50"
                    }`}
                    onClick={() => !isDisabled && togglePhotoSelection(photo.id)}
                  >
                    <img
                      src={photo.optimized_url || photo.original_url}
                      alt={photo.dish_name || "Foto"}
                      className="w-full h-full object-cover"
                    />
                    {isSelected && (
                      <div className="absolute top-1 right-1">
                        <Badge className="bg-primary text-primary-foreground">
                          {selectedPhotoIds.indexOf(photo.id) + 1}
                        </Badge>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {selectedPhotoIds.length > 0 && selectedPhotoIds.length < 2 && (
          <p className="text-sm text-muted-foreground">
            Selecione pelo menos mais {2 - selectedPhotoIds.length} foto(s)
          </p>
        )}

        <Button
          onClick={handleCreateCombo}
          disabled={!canCreate || isCreating}
          className="w-full"
          size="lg"
        >
          {isCreating ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Criando combo...
            </>
          ) : (
            <>
              <Layers className="mr-2 h-4 w-4" />
              Criar Combo
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  );
};