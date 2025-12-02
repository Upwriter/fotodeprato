import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Layers, Loader2, AlertCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { ComboPhotoUploader } from "./ComboPhotoUploader";

interface Photo {
  id: string;
  original_url: string;
  optimized_url: string | null;
  dish_name: string | null;
  status: string;
}

interface ComboCreatorProps {
  photos: Photo[];
  onCreateCombo: (params: { photoIds: string[]; comboName: string; newFiles?: File[] }) => Promise<void>;
  onUploadPhoto: (file: File, dishName: string) => Promise<Photo>;
  isCreating: boolean;
  userPlan: string;
  remainingCredits?: number;
}

export const ComboCreator = ({ 
  photos, 
  onCreateCombo, 
  onUploadPhoto,
  isCreating, 
  userPlan,
  remainingCredits
}: ComboCreatorProps) => {
  const [selectedPhotoIds, setSelectedPhotoIds] = useState<string[]>([]);
  const [newFiles, setNewFiles] = useState<File[]>([]);
  const [comboName, setComboName] = useState("");
  const [isOptimizingNew, setIsOptimizingNew] = useState(false);

  const completedPhotos = photos.filter(p => p.status === "completed");
  const totalSelected = selectedPhotoIds.length + newFiles.length;

  const togglePhotoSelection = (photoId: string) => {
    setSelectedPhotoIds(prev => {
      if (prev.includes(photoId)) {
        return prev.filter(id => id !== photoId);
      }
      if (totalSelected >= 5) {
        return prev;
      }
      return [...prev, photoId];
    });
  };

  const handleCreateCombo = async () => {
    if (totalSelected < 2 || !comboName.trim()) return;

    try {
      // Send selected photos from gallery AND new files directly to combo creation
      // No need to optimize new photos individually - the combo function will handle it
      await onCreateCombo({ 
        photoIds: selectedPhotoIds, 
        comboName: comboName.trim(),
        newFiles: newFiles.length > 0 ? newFiles : undefined
      });
      
      // Reset state
      setSelectedPhotoIds([]);
      setNewFiles([]);
      setComboName("");
    } catch (error) {
      console.error('Error creating combo:', error);
    }
  };

  const canCreate = totalSelected >= 2 && totalSelected <= 5 && comboName.trim();
  
  // Calculate credit cost for Pro users - only 1 credit per combo
  const creditCost = userPlan === 'pro' ? 1 : 0;
  const hasEnoughCredits = userPlan === 'unlimited' || (remainingCredits !== undefined && remainingCredits >= creditCost);

  return (
    <Card className="shadow-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
          <Layers className="h-5 w-5" />
          Criar Combo
        </CardTitle>
        <CardDescription className="text-sm">
          Combine de 2 a 5 fotos (da galeria ou novas) em uma única composição profissional
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {userPlan === 'pro' && remainingCredits !== undefined && (
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Você tem {remainingCredits} crédito(s) restante(s). 
              {creditCost > 0 && ` Esta operação usará ${creditCost} crédito (1 combo).`}
            </AlertDescription>
          </Alert>
        )}

        <div className="space-y-2">
          <Label htmlFor="combo-name">Nome do Combo</Label>
          <Input
            id="combo-name"
            placeholder="Ex: Combo X-Burger"
            value={comboName}
            onChange={(e) => setComboName(e.target.value)}
            disabled={isCreating || isOptimizingNew}
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label>Selecione da Galeria ({selectedPhotoIds.length}/{5 - newFiles.length})</Label>
            {selectedPhotoIds.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedPhotoIds([])}
                disabled={isCreating || isOptimizingNew}
              >
                Limpar seleção
              </Button>
            )}
          </div>

          {completedPhotos.length === 0 ? (
            <p className="text-xs sm:text-sm text-muted-foreground text-center py-6 sm:py-8">
              Você não tem fotos otimizadas na galeria. Adicione fotos novas abaixo.
            </p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 sm:gap-3">
              {completedPhotos.map((photo) => {
                const isSelected = selectedPhotoIds.includes(photo.id);
                const isDisabled = !isSelected && totalSelected >= 5;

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

        <ComboPhotoUploader
          onPhotosSelected={setNewFiles}
          maxPhotos={5 - selectedPhotoIds.length}
          disabled={isCreating || isOptimizingNew}
        />

        {totalSelected > 0 && totalSelected < 2 && (
          <p className="text-sm text-muted-foreground">
            Selecione pelo menos mais {2 - totalSelected} foto(s)
          </p>
        )}

        {!hasEnoughCredits && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Créditos insuficientes. Você precisa de {creditCost} crédito(s) mas tem apenas {remainingCredits}.
            </AlertDescription>
          </Alert>
        )}

        <Button
          onClick={handleCreateCombo}
          disabled={!canCreate || isCreating || !hasEnoughCredits}
          className="w-full min-h-[48px]"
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
