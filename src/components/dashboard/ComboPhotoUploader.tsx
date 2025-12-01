import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Upload, X } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface ComboPhotoUploaderProps {
  onPhotosSelected: (files: File[]) => void;
  maxPhotos: number;
  disabled?: boolean;
}

export const ComboPhotoUploader = ({ onPhotosSelected, maxPhotos, disabled }: ComboPhotoUploaderProps) => {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    
    // Validate file size (10MB max per file)
    const maxSize = 10 * 1024 * 1024; // 10MB in bytes
    const invalidFiles = files.filter(file => file.size > maxSize);
    
    if (invalidFiles.length > 0) {
      alert(`${invalidFiles.length} arquivo(s) excede(m) o tamanho máximo de 10MB e foi(foram) removido(s).`);
    }
    
    const validFiles = files.filter(file => file.size <= maxSize);
    const newFiles = [...selectedFiles, ...validFiles].slice(0, maxPhotos);
    setSelectedFiles(newFiles);
    onPhotosSelected(newFiles);
  };

  const removeFile = (index: number) => {
    const newFiles = selectedFiles.filter((_, i) => i !== index);
    setSelectedFiles(newFiles);
    onPhotosSelected(newFiles);
  };

  return (
    <div className="space-y-3">
      <Label htmlFor="new-photos">Adicionar Novas Fotos</Label>
      
      {selectedFiles.length > 0 && (
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
          {selectedFiles.map((file, index) => (
            <div key={index} className="relative aspect-square rounded-lg overflow-hidden border-2 border-primary">
              <img
                src={URL.createObjectURL(file)}
                alt={`Upload ${index + 1}`}
                className="w-full h-full object-cover"
              />
              <Button
                variant="destructive"
                size="icon"
                className="absolute top-1 right-1 h-6 w-6"
                onClick={() => removeFile(index)}
                disabled={disabled}
              >
                <X className="h-3 w-3" />
              </Button>
            </div>
          ))}
        </div>
      )}

      {selectedFiles.length < maxPhotos && (
        <div className="border-2 border-dashed border-border rounded-lg p-4 text-center hover:border-primary transition-colors">
          <Input
            id="new-photos"
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileChange}
            disabled={disabled}
            className="hidden"
          />
          <Label htmlFor="new-photos" className="cursor-pointer block">
            <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">
              Clique para adicionar fotos ({selectedFiles.length}/{maxPhotos})
            </p>
          </Label>
        </div>
      )}

      {selectedFiles.length > 0 && (
        <Alert>
          <AlertDescription className="text-sm">
            {selectedFiles.length} nova(s) foto(s) será(ão) otimizada(s) antes de criar o combo
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
};
