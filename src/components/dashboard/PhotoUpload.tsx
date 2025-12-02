import { useState, useCallback, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Upload, X, Crown, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { BackgroundSelector, BackgroundType } from "./BackgroundSelector";
import { PhotoProcessingLoader } from "./PhotoProcessingLoader";
import { Link } from "react-router-dom";

interface PhotoUploadProps {
  onUpload: (args: { file: File; dishName: string; backgroundType?: BackgroundType }) => void;
  isUploading: boolean;
  remainingPhotos: number;
  userPlan: string;
}

export const PhotoUpload = ({ onUpload, isUploading, remainingPhotos, userPlan }: PhotoUploadProps) => {
  const { toast } = useToast();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [dishName, setDishName] = useState("");
  const [backgroundType, setBackgroundType] = useState<BackgroundType>("none");
  const [isDragging, setIsDragging] = useState(false);
  const wasUploading = useRef(false);

  const isProPlan = userPlan === "pro" || userPlan === "unlimited";

  // Limpar formulário após upload completar
  useEffect(() => {
    if (!isUploading && wasUploading.current) {
      setSelectedFile(null);
      setPreview(null);
      setDishName("");
      setBackgroundType("none");
    }
    wasUploading.current = isUploading;
  }, [isUploading]);

  const handleFileSelect = useCallback((file: File) => {
    if (!file.type.startsWith("image/")) {
      toast({
        title: "Arquivo inválido",
        description: "Por favor, selecione apenas imagens.",
        variant: "destructive",
      });
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      toast({
        title: "Arquivo muito grande",
        description: "O tamanho máximo é 10MB.",
        variant: "destructive",
      });
      return;
    }

    setSelectedFile(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  }, [toast]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    if (file) {
      handleFileSelect(file);
    }
  }, [handleFileSelect]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleSubmit = () => {
    if (!selectedFile) {
      toast({
        title: "Nenhuma foto selecionada",
        description: "Por favor, selecione uma foto primeiro.",
        variant: "destructive",
      });
      return;
    }

    if (!dishName.trim()) {
      toast({
        title: "Nome do prato obrigatório",
        description: "Por favor, informe o nome do prato.",
        variant: "destructive",
      });
      return;
    }

    if (remainingPhotos <= 0) {
      toast({
        title: "Limite atingido",
        description: "Você atingiu o limite de fotos do seu plano. Faça upgrade para continuar.",
        variant: "destructive",
      });
      return;
    }

    onUpload({ file: selectedFile, dishName, backgroundType: isProPlan ? backgroundType : undefined });
  };

  const handleClear = () => {
    setSelectedFile(null);
    setPreview(null);
    setDishName("");
    setBackgroundType("none");
  };

  return (
    <Card className="shadow-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Upload className="h-5 w-5" />
          Enviar Nova Foto
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {!preview ? (
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
              isDragging
                ? "border-primary bg-primary/5"
                : "border-border hover:border-primary/50"
            }`}
            onClick={() => document.getElementById("file-input")?.click()}
          >
            <Upload className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
            <p className="text-lg font-medium text-foreground mb-2">
              Arraste sua foto aqui
            </p>
            <p className="text-sm text-muted-foreground mb-4">
              ou clique para selecionar
            </p>
            <p className="text-xs text-muted-foreground">
              PNG, JPG ou WEBP (máx. 10MB)
            </p>
            <input
              id="file-input"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleFileSelect(file);
              }}
            />
          </div>
        ) : (
          <div className="space-y-4">
            <div className="relative rounded-lg overflow-hidden">
              <img
                src={preview}
                alt="Preview"
                className={`w-full h-64 object-cover transition-all ${isUploading ? "blur-sm" : ""}`}
              />
              {isUploading ? (
                <PhotoProcessingLoader dishName={dishName || undefined} />
              ) : (
                <Button
                  variant="destructive"
                  size="icon"
                  className="absolute top-2 right-2"
                  onClick={handleClear}
                >
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="dish-name">Nome do Prato</Label>
              <Input
                id="dish-name"
                placeholder="Ex: Hambúrguer Artesanal"
                value={dishName}
                onChange={(e) => setDishName(e.target.value)}
                disabled={isUploading}
              />
            </div>

            {isProPlan ? (
              <BackgroundSelector
                value={backgroundType}
                onChange={setBackgroundType}
                disabled={isUploading}
              />
            ) : (
              <Alert className="border-primary/20 bg-primary/5">
                <Crown className="h-4 w-4" />
                <AlertDescription>
                  <strong>Quer trocar o fundo?</strong> Faça upgrade para o{" "}
                  <Link to="/planos" className="underline font-semibold">
                    Plano Pro
                  </Link>{" "}
                  e escolha entre fundos profissionais (madeira, mármore, concreto, pedra).
                </AlertDescription>
              </Alert>
            )}

            <Button
              onClick={handleSubmit}
              disabled={isUploading || remainingPhotos <= 0}
              className="w-full"
            >
              {isUploading ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Enviando e processando...
                </>
              ) : (
                "Otimizar com IA"
              )}
            </Button>

            {remainingPhotos <= 0 && (
              <p className="text-sm text-destructive text-center">
                Você atingiu o limite do seu plano
              </p>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};