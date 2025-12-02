import { useState, useRef, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Download, RotateCcw, Upload, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useSavedLogos } from "@/hooks/useSavedLogos";

interface InstagramTextEditorProps {
  imageUrl: string;
  onExport: (dataUrl: string) => void;
  onBack?: () => void;
}

interface LogoSettings {
  logo: string | null;
  logoPosition: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  logoSize: "small" | "medium" | "large";
}

const LOGO_POSITIONS = [
  { value: "top-left", label: "Sup. Esq." },
  { value: "top-right", label: "Sup. Dir." },
  { value: "bottom-left", label: "Inf. Esq." },
  { value: "bottom-right", label: "Inf. Dir." },
];

const LOGO_SIZES = [
  { value: "small", label: "P", size: 80 },
  { value: "medium", label: "M", size: 120 },
  { value: "large", label: "G", size: 160 },
];

export const InstagramTextEditor = ({ imageUrl, onExport, onBack }: InstagramTextEditorProps) => {
  const { toast } = useToast();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const logoImageRef = useRef<HTMLImageElement | null>(null);
  const { savedLogos, saveLogo, deleteLogo } = useSavedLogos();
  
  const [settings, setSettings] = useState<LogoSettings>({
    logo: null,
    logoPosition: "top-left",
    logoSize: "medium",
  });

  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [isImageLoaded, setIsImageLoaded] = useState(false);

  // Load the base image
  useEffect(() => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      imageRef.current = img;
      setIsImageLoaded(true);
    };
    img.onerror = () => {
      toast({
        title: "Erro ao carregar imagem",
        description: "Não foi possível carregar a imagem base",
        variant: "destructive",
      });
    };
    img.src = imageUrl;
  }, [imageUrl, toast]);

  // Load logo image when changed
  useEffect(() => {
    if (settings.logo) {
      const img = new Image();
      img.onload = () => {
        logoImageRef.current = img;
        renderCanvas();
      };
      img.src = settings.logo;
    } else {
      logoImageRef.current = null;
    }
  }, [settings.logo]);

  // Render canvas whenever settings change
  const renderCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const baseImage = imageRef.current;

    if (!canvas || !ctx || !baseImage || !isImageLoaded) return;

    const SIZE = 1080;
    canvas.width = SIZE;
    canvas.height = SIZE;

    // Draw base image (cover the entire canvas)
    const imgRatio = baseImage.width / baseImage.height;
    let drawWidth = SIZE;
    let drawHeight = SIZE;
    let offsetX = 0;
    let offsetY = 0;

    if (imgRatio > 1) {
      drawWidth = SIZE * imgRatio;
      offsetX = -(drawWidth - SIZE) / 2;
    } else {
      drawHeight = SIZE / imgRatio;
      offsetY = -(drawHeight - SIZE) / 2;
    }

    ctx.drawImage(baseImage, offsetX, offsetY, drawWidth, drawHeight);

    // Draw logo if present
    if (logoImageRef.current && settings.logo) {
      const logoSize = LOGO_SIZES.find(s => s.value === settings.logoSize)?.size || 120;
      const logo = logoImageRef.current;
      const logoRatio = logo.width / logo.height;
      const logoWidth = logoSize;
      const logoHeight = logoSize / logoRatio;

      let logoX = 40;
      let logoY = 40;

      switch (settings.logoPosition) {
        case "top-right":
          logoX = SIZE - logoWidth - 40;
          logoY = 40;
          break;
        case "bottom-left":
          logoX = 40;
          logoY = SIZE - logoHeight - 40;
          break;
        case "bottom-right":
          logoX = SIZE - logoWidth - 40;
          logoY = SIZE - logoHeight - 40;
          break;
      }

      // Draw logo with white background
      ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
      ctx.beginPath();
      ctx.roundRect(logoX - 8, logoY - 8, logoWidth + 16, logoHeight + 16, 8);
      ctx.fill();
      ctx.drawImage(logo, logoX, logoY, logoWidth, logoHeight);
    }
  }, [settings, isImageLoaded]);

  // Re-render when settings change
  useEffect(() => {
    renderCanvas();
  }, [renderCanvas]);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        toast({
          title: "Logo muito grande",
          description: "O logo deve ter no máximo 2MB",
          variant: "destructive",
        });
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setLogoPreview(base64);
        setSettings(prev => ({ ...prev, logo: base64 }));
        saveLogo(base64);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSelectSavedLogo = (base64: string) => {
    setLogoPreview(base64);
    setSettings(prev => ({ ...prev, logo: base64 }));
  };

  const handleDeleteSavedLogo = (logoId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    deleteLogo(logoId);
  };

  const handleRemoveLogo = () => {
    setLogoPreview(null);
    setSettings(prev => ({ ...prev, logo: null }));
  };

  const handleExport = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dataUrl = canvas.toDataURL("image/jpeg", 0.95);
    onExport(dataUrl);
  };

  const handleReset = () => {
    setSettings({
      logo: null,
      logoPosition: "top-left",
      logoSize: "medium",
    });
    setLogoPreview(null);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
      {/* Canvas Preview */}
      <div className="space-y-2 order-2 lg:order-1">
        <div className="flex items-center justify-between">
          <Label className="text-sm font-semibold">Preview (1080×1080px)</Label>
          <Button variant="ghost" size="sm" onClick={handleReset}>
            <RotateCcw className="h-3 w-3 mr-1" />
            Resetar
          </Button>
        </div>
        <div className="relative aspect-square w-full max-w-[400px] mx-auto bg-muted rounded-lg overflow-hidden border-2 border-border">
          <canvas
            ref={canvasRef}
            className="w-full h-full object-contain"
          />
        </div>
        
        {/* Export buttons */}
        <div className="flex gap-2 pt-2">
          {onBack && (
            <Button variant="outline" onClick={onBack} className="flex-1">
              Voltar
            </Button>
          )}
          <Button onClick={handleExport} className="flex-1">
            <Download className="h-4 w-4 mr-2" />
            Baixar Imagem
          </Button>
        </div>
      </div>

      {/* Controls - Logo Only */}
      <div className="space-y-4 order-1 lg:order-2">
        {/* Logo Upload */}
        <div className="space-y-2">
          <Label className="text-sm font-semibold flex items-center gap-1">
            <Upload className="h-3 w-3" />
            Logo do Restaurante
          </Label>
          
          {logoPreview ? (
            <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
              <img src={logoPreview} alt="Logo" className="h-12 w-12 object-contain rounded" />
              <span className="text-sm flex-1">Logo carregado</span>
              <Button variant="ghost" size="sm" onClick={handleRemoveLogo}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <div className="border-2 border-dashed border-border rounded-lg p-4 text-center">
              <input
                type="file"
                accept="image/*"
                onChange={handleLogoUpload}
                className="hidden"
                id="logo-upload"
              />
              <label htmlFor="logo-upload" className="cursor-pointer">
                <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                <p className="text-sm text-muted-foreground">Clique para enviar logo</p>
                <p className="text-xs text-muted-foreground mt-1">PNG ou JPG até 2MB</p>
              </label>
            </div>
          )}

          {/* Saved Logos */}
          {savedLogos.length > 0 && (
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">Logos Salvos</Label>
              <div className="flex gap-2 flex-wrap">
                {savedLogos.map((logo) => (
                  <div
                    key={logo.id}
                    onClick={() => handleSelectSavedLogo(logo.base64)}
                    className={`relative h-12 w-12 rounded border-2 cursor-pointer transition-all ${
                      settings.logo === logo.base64 ? 'border-primary' : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <img src={logo.base64} alt="Saved logo" className="h-full w-full object-contain rounded" />
                    <button
                      onClick={(e) => handleDeleteSavedLogo(logo.id, e)}
                      className="absolute -top-1.5 -right-1.5 h-4 w-4 bg-destructive text-destructive-foreground rounded-full flex items-center justify-center text-xs"
                    >
                      <X className="h-2.5 w-2.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Logo Position */}
        {settings.logo && (
          <>
            <div className="space-y-2">
              <Label className="text-sm">Posição do Logo</Label>
              <RadioGroup
                value={settings.logoPosition}
                onValueChange={(value) => setSettings(prev => ({ ...prev, logoPosition: value as LogoSettings["logoPosition"] }))}
                className="grid grid-cols-2 gap-2"
              >
                {LOGO_POSITIONS.map((pos) => (
                  <div key={pos.value} className="flex items-center space-x-2">
                    <RadioGroupItem value={pos.value} id={`pos-${pos.value}`} />
                    <Label htmlFor={`pos-${pos.value}`} className="text-sm cursor-pointer">
                      {pos.label}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>

            {/* Logo Size */}
            <div className="space-y-2">
              <Label className="text-sm">Tamanho do Logo</Label>
              <RadioGroup
                value={settings.logoSize}
                onValueChange={(value) => setSettings(prev => ({ ...prev, logoSize: value as LogoSettings["logoSize"] }))}
                className="flex gap-4"
              >
                {LOGO_SIZES.map((size) => (
                  <div key={size.value} className="flex items-center space-x-2">
                    <RadioGroupItem value={size.value} id={`size-${size.value}`} />
                    <Label htmlFor={`size-${size.value}`} className="text-sm cursor-pointer">
                      {size.label} ({size.size}px)
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>
          </>
        )}

        {!settings.logo && (
          <p className="text-sm text-muted-foreground text-center py-4">
            Envie um logo para personalizar sua foto
          </p>
        )}
      </div>
    </div>
  );
};
