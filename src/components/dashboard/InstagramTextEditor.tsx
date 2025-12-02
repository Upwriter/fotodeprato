import { useState, useRef, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Download, RotateCcw, Type, Palette, Move, Upload, X, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useSavedLogos } from "@/hooks/useSavedLogos";

interface InstagramTextEditorProps {
  imageUrl: string;
  initialDishName?: string | null;
  onExport: (dataUrl: string) => void;
  onBack?: () => void;
}

interface TextSettings {
  dishName: string;
  normalPrice: string;
  promoPrice: string;
  customText: string;
  fontFamily: string;
  textColor: string;
  textPosition: "bottom-center" | "bottom-left" | "bottom-right" | "top-center" | "center";
  fontSize: "small" | "medium" | "large" | "xlarge";
  showShadow: boolean;
  showBackground: boolean;
  logo: string | null;
  logoPosition: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  logoSize: "small" | "medium" | "large";
}

const FONTS = [
  { value: "Montserrat", label: "Montserrat", description: "Moderna" },
  { value: "Playfair Display", label: "Playfair", description: "Elegante" },
  { value: "Oswald", label: "Oswald", description: "Impacto" },
  { value: "Poppins", label: "Poppins", description: "Versátil" },
  { value: "Bebas Neue", label: "Bebas", description: "Bold" },
  { value: "Lato", label: "Lato", description: "Clean" },
];

const COLORS = [
  { value: "#FFFFFF", label: "Branco" },
  { value: "#000000", label: "Preto" },
  { value: "#E63946", label: "Vermelho" },
  { value: "#F4A261", label: "Laranja" },
  { value: "#E9C46A", label: "Dourado" },
  { value: "#2A9D8F", label: "Verde" },
];

const POSITIONS = [
  { value: "bottom-center", label: "Inferior Centro" },
  { value: "bottom-left", label: "Inferior Esquerda" },
  { value: "bottom-right", label: "Inferior Direita" },
  { value: "top-center", label: "Superior Centro" },
  { value: "center", label: "Centro" },
];

const SIZES = [
  { value: "small", label: "P", fontSize: 36 },
  { value: "medium", label: "M", fontSize: 48 },
  { value: "large", label: "G", fontSize: 64 },
  { value: "xlarge", label: "XG", fontSize: 80 },
];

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

export const InstagramTextEditor = ({ imageUrl, initialDishName, onExport, onBack }: InstagramTextEditorProps) => {
  const { toast } = useToast();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const logoImageRef = useRef<HTMLImageElement | null>(null);
  const { savedLogos, saveLogo, deleteLogo } = useSavedLogos();
  
  const [settings, setSettings] = useState<TextSettings>({
    dishName: initialDishName || "",
    normalPrice: "",
    promoPrice: "",
    customText: "",
    fontFamily: "Montserrat",
    textColor: "#FFFFFF",
    textPosition: "bottom-center",
    fontSize: "large",
    showShadow: true,
    showBackground: true,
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

    // Prepare text rendering
    const fontSize = SIZES.find(s => s.value === settings.fontSize)?.fontSize || 64;
    const smallFontSize = fontSize * 0.5;
    const padding = 40;
    const lineHeight = fontSize * 1.2;

    // Calculate text position
    let textX = SIZE / 2;
    let textY = SIZE - padding - 60;
    let textAlign: CanvasTextAlign = "center";

    switch (settings.textPosition) {
      case "bottom-left":
        textX = padding;
        textAlign = "left";
        break;
      case "bottom-right":
        textX = SIZE - padding;
        textAlign = "right";
        break;
      case "top-center":
        textY = padding + fontSize + 60;
        break;
      case "center":
        textY = SIZE / 2;
        break;
    }

    ctx.textAlign = textAlign;

    // Calculate background dimensions
    if (settings.showBackground && settings.dishName) {
      ctx.font = `bold ${fontSize}px "${settings.fontFamily}", sans-serif`;
      const dishNameWidth = ctx.measureText(settings.dishName).width;
      
      let maxWidth = dishNameWidth;
      let totalHeight = lineHeight;

      if (settings.normalPrice || settings.promoPrice) {
        ctx.font = `${smallFontSize}px "${settings.fontFamily}", sans-serif`;
        const priceText = settings.promoPrice 
          ? `${settings.normalPrice ? settings.normalPrice + " → " : ""}${settings.promoPrice}`
          : settings.normalPrice;
        if (priceText) {
          maxWidth = Math.max(maxWidth, ctx.measureText(priceText).width);
          totalHeight += smallFontSize * 1.2;
        }
      }

      if (settings.customText) {
        ctx.font = `${smallFontSize * 0.85}px "${settings.fontFamily}", sans-serif`;
        maxWidth = Math.max(maxWidth, ctx.measureText(settings.customText).width);
        totalHeight += smallFontSize;
      }

      const bgPadding = 24;
      const bgWidth = maxWidth + bgPadding * 2;
      const bgHeight = totalHeight + bgPadding * 1.5;
      
      let bgX = textX - bgWidth / 2;
      if (textAlign === "left") bgX = textX - bgPadding;
      if (textAlign === "right") bgX = textX - bgWidth + bgPadding;
      
      const bgY = textY - fontSize - bgPadding / 2;

      // Draw background
      ctx.fillStyle = "rgba(0, 0, 0, 0.7)";
      ctx.beginPath();
      ctx.roundRect(bgX, bgY, bgWidth, bgHeight, 12);
      ctx.fill();
    }

    // Setup text styles
    if (settings.showShadow) {
      ctx.shadowColor = "rgba(0, 0, 0, 0.8)";
      ctx.shadowBlur = 8;
      ctx.shadowOffsetX = 2;
      ctx.shadowOffsetY = 2;
    }

    ctx.fillStyle = settings.textColor;

    // Draw dish name
    if (settings.dishName) {
      ctx.font = `bold ${fontSize}px "${settings.fontFamily}", sans-serif`;
      ctx.fillText(settings.dishName, textX, textY);
    }

    // Draw prices
    let currentY = textY + lineHeight * 0.7;
    if (settings.normalPrice || settings.promoPrice) {
      ctx.font = `${smallFontSize}px "${settings.fontFamily}", sans-serif`;
      
      if (settings.promoPrice && settings.normalPrice) {
        // Strikethrough for original price
        const normalWidth = ctx.measureText(settings.normalPrice).width;
        ctx.fillStyle = "rgba(255, 255, 255, 0.6)";
        ctx.fillText(settings.normalPrice, textX - normalWidth / 2 - 30, currentY);
        
        // Draw strikethrough line
        ctx.strokeStyle = "rgba(255, 255, 255, 0.6)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        let strikeX = textX - normalWidth / 2 - 30;
        if (textAlign === "left") strikeX = textX;
        if (textAlign === "right") strikeX = textX - normalWidth;
        ctx.moveTo(strikeX - 5, currentY - smallFontSize * 0.3);
        ctx.lineTo(strikeX + normalWidth + 5, currentY - smallFontSize * 0.3);
        ctx.stroke();

        // Promo price in highlight color
        ctx.fillStyle = "#4ADE80";
        ctx.font = `bold ${smallFontSize * 1.2}px "${settings.fontFamily}", sans-serif`;
        ctx.fillText(settings.promoPrice, textX + normalWidth / 2 + 30, currentY);
      } else if (settings.promoPrice) {
        ctx.fillStyle = "#4ADE80";
        ctx.font = `bold ${smallFontSize * 1.2}px "${settings.fontFamily}", sans-serif`;
        ctx.fillText(settings.promoPrice, textX, currentY);
      } else if (settings.normalPrice) {
        ctx.fillStyle = settings.textColor;
        ctx.fillText(settings.normalPrice, textX, currentY);
      }
      currentY += smallFontSize * 1.2;
    }

    // Draw custom text
    if (settings.customText) {
      ctx.fillStyle = settings.textColor;
      ctx.font = `${smallFontSize * 0.85}px "${settings.fontFamily}", sans-serif`;
      ctx.fillText(settings.customText, textX, currentY);
    }

    // Reset shadow
    ctx.shadowColor = "transparent";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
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
      dishName: initialDishName || "",
      normalPrice: "",
      promoPrice: "",
      customText: "",
      fontFamily: "Montserrat",
      textColor: "#FFFFFF",
      textPosition: "bottom-center",
      fontSize: "large",
      showShadow: true,
      showBackground: true,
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
          <Label className="text-sm font-semibold">Preview em Tempo Real</Label>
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
        <p className="text-xs text-muted-foreground text-center">
          Texto 100% preciso • Renderizado em 1080×1080px
        </p>
        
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

      {/* Controls */}
      <div className="space-y-4 order-1 lg:order-2 overflow-y-auto max-h-[60vh] lg:max-h-none pr-2">
        {/* Dish Name */}
        <div className="space-y-1.5">
          <Label className="text-sm flex items-center gap-1">
            <Type className="h-3 w-3" />
            Nome do Prato
          </Label>
          <Input
            value={settings.dishName}
            onChange={(e) => setSettings(prev => ({ ...prev, dishName: e.target.value }))}
            placeholder="Ex: Hambúrguer Artesanal"
            maxLength={40}
            className="h-9"
          />
        </div>

        {/* Prices */}
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label className="text-sm">Preço Normal</Label>
            <Input
              value={settings.normalPrice}
              onChange={(e) => setSettings(prev => ({ ...prev, normalPrice: e.target.value }))}
              placeholder="R$ 45,00"
              maxLength={15}
              className="h-9"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-sm">Preço Promo</Label>
            <Input
              value={settings.promoPrice}
              onChange={(e) => setSettings(prev => ({ ...prev, promoPrice: e.target.value }))}
              placeholder="R$ 35,00"
              maxLength={15}
              className="h-9"
            />
          </div>
        </div>

        {/* Custom Text */}
        <div className="space-y-1.5">
          <Label className="text-sm">Texto Adicional</Label>
          <Textarea
            value={settings.customText}
            onChange={(e) => setSettings(prev => ({ ...prev, customText: e.target.value }))}
            placeholder="Descrição curta..."
            maxLength={50}
            rows={2}
            className="text-sm resize-none"
          />
          <p className="text-[10px] text-muted-foreground">{settings.customText.length}/50</p>
        </div>

        {/* Typography */}
        <div className="space-y-2">
          <Label className="text-sm flex items-center gap-1">
            <Type className="h-3 w-3" />
            Tipografia
          </Label>
          <RadioGroup
            value={settings.fontFamily}
            onValueChange={(value) => setSettings(prev => ({ ...prev, fontFamily: value }))}
            className="grid grid-cols-3 gap-1.5"
          >
            {FONTS.map((font) => (
              <div key={font.value}>
                <RadioGroupItem value={font.value} id={`font-${font.value}`} className="peer sr-only" />
                <Label
                  htmlFor={`font-${font.value}`}
                  className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-card p-2 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary cursor-pointer transition-all"
                  style={{ fontFamily: font.value }}
                >
                  <span className="text-sm font-bold">{font.label}</span>
                  <span className="text-[9px] text-muted-foreground">{font.description}</span>
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        {/* Text Color */}
        <div className="space-y-2">
          <Label className="text-sm flex items-center gap-1">
            <Palette className="h-3 w-3" />
            Cor do Texto
          </Label>
          <RadioGroup
            value={settings.textColor}
            onValueChange={(value) => setSettings(prev => ({ ...prev, textColor: value }))}
            className="flex flex-wrap gap-1.5"
          >
            {COLORS.map((color) => (
              <div key={color.value}>
                <RadioGroupItem value={color.value} id={`color-${color.value}`} className="peer sr-only" />
                <Label
                  htmlFor={`color-${color.value}`}
                  className="flex items-center justify-center w-9 h-9 rounded-full border-2 border-muted hover:border-muted-foreground peer-data-[state=checked]:border-primary peer-data-[state=checked]:ring-2 peer-data-[state=checked]:ring-primary/50 cursor-pointer transition-all"
                  style={{ backgroundColor: color.value }}
                  title={color.label}
                >
                  {settings.textColor === color.value && (
                    <Check className={`h-4 w-4 ${color.value === "#FFFFFF" ? "text-black" : "text-white"}`} />
                  )}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        {/* Text Position */}
        <div className="space-y-2">
          <Label className="text-sm flex items-center gap-1">
            <Move className="h-3 w-3" />
            Posição do Texto
          </Label>
          <RadioGroup
            value={settings.textPosition}
            onValueChange={(value) => setSettings(prev => ({ ...prev, textPosition: value as any }))}
            className="grid grid-cols-3 gap-1.5"
          >
            {POSITIONS.map((pos) => (
              <div key={pos.value}>
                <RadioGroupItem value={pos.value} id={`pos-${pos.value}`} className="peer sr-only" />
                <Label
                  htmlFor={`pos-${pos.value}`}
                  className="flex items-center justify-center rounded-md border-2 border-muted bg-card px-2 py-1.5 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary cursor-pointer text-xs transition-all"
                >
                  {pos.label}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        {/* Font Size */}
        <div className="space-y-2">
          <Label className="text-sm">Tamanho da Fonte</Label>
          <RadioGroup
            value={settings.fontSize}
            onValueChange={(value) => setSettings(prev => ({ ...prev, fontSize: value as any }))}
            className="grid grid-cols-4 gap-1.5"
          >
            {SIZES.map((size) => (
              <div key={size.value}>
                <RadioGroupItem value={size.value} id={`size-${size.value}`} className="peer sr-only" />
                <Label
                  htmlFor={`size-${size.value}`}
                  className="flex items-center justify-center rounded-md border-2 border-muted bg-card px-3 py-2 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary cursor-pointer font-bold transition-all"
                >
                  {size.label}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        {/* Effects */}
        <div className="space-y-2">
          <Label className="text-sm">Efeitos</Label>
          <div className="flex gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={settings.showShadow}
                onChange={(e) => setSettings(prev => ({ ...prev, showShadow: e.target.checked }))}
                className="h-4 w-4 rounded border-muted"
              />
              <span className="text-sm">Sombra</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={settings.showBackground}
                onChange={(e) => setSettings(prev => ({ ...prev, showBackground: e.target.checked }))}
                className="h-4 w-4 rounded border-muted"
              />
              <span className="text-sm">Fundo</span>
            </label>
          </div>
        </div>

        {/* Logo Section */}
        <div className="space-y-2 pt-2 border-t">
          <Label className="text-sm">Logo do Restaurante</Label>
          <div className="flex items-center gap-2">
            <Input
              type="file"
              accept="image/*"
              onChange={handleLogoUpload}
              className="hidden"
              id="logo-upload"
            />
            <Label
              htmlFor="logo-upload"
              className="flex items-center gap-2 px-3 py-1.5 text-sm border rounded-md cursor-pointer hover:bg-accent transition-colors"
            >
              <Upload className="h-3 w-3" />
              {logoPreview ? "Trocar" : "Upload"}
            </Label>
            {logoPreview && (
              <>
                <div className="w-10 h-10 rounded-md overflow-hidden border">
                  <img src={logoPreview} alt="Logo" className="w-full h-full object-contain bg-white" />
                </div>
                <Button variant="ghost" size="sm" onClick={handleRemoveLogo}>
                  <X className="h-4 w-4" />
                </Button>
              </>
            )}
          </div>

          {/* Saved Logos */}
          {savedLogos.length > 0 && (
            <div className="space-y-1.5">
              <p className="text-xs text-muted-foreground">Logos salvos:</p>
              <div className="grid grid-cols-5 gap-1.5">
                {savedLogos.map((savedLogo) => (
                  <button
                    key={savedLogo.id}
                    type="button"
                    onClick={() => handleSelectSavedLogo(savedLogo.base64)}
                    className={`relative aspect-square rounded-md overflow-hidden border-2 transition-all hover:scale-105 group ${
                      logoPreview === savedLogo.base64
                        ? "border-primary ring-1 ring-primary"
                        : "border-muted hover:border-muted-foreground"
                    }`}
                  >
                    <img
                      src={savedLogo.base64}
                      alt="Saved logo"
                      className="w-full h-full object-contain bg-white/50"
                    />
                    {logoPreview === savedLogo.base64 && (
                      <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                        <Check className="h-4 w-4 text-primary" />
                      </div>
                    )}
                    <button
                      onClick={(e) => handleDeleteSavedLogo(savedLogo.id, e)}
                      className="absolute top-0.5 right-0.5 p-0.5 bg-destructive text-destructive-foreground rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="h-2.5 w-2.5" />
                    </button>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Logo Position & Size */}
          {logoPreview && (
            <>
              <div className="space-y-1.5">
                <Label className="text-xs">Posição do Logo</Label>
                <RadioGroup
                  value={settings.logoPosition}
                  onValueChange={(value) => setSettings(prev => ({ ...prev, logoPosition: value as any }))}
                  className="grid grid-cols-4 gap-1"
                >
                  {LOGO_POSITIONS.map((pos) => (
                    <div key={pos.value}>
                      <RadioGroupItem value={pos.value} id={`logo-pos-${pos.value}`} className="peer sr-only" />
                      <Label
                        htmlFor={`logo-pos-${pos.value}`}
                        className="flex items-center justify-center rounded-md border-2 border-muted bg-card px-1 py-1 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary cursor-pointer text-[10px] transition-all"
                      >
                        {pos.label}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">Tamanho do Logo</Label>
                <RadioGroup
                  value={settings.logoSize}
                  onValueChange={(value) => setSettings(prev => ({ ...prev, logoSize: value as any }))}
                  className="grid grid-cols-3 gap-1"
                >
                  {LOGO_SIZES.map((size) => (
                    <div key={size.value}>
                      <RadioGroupItem value={size.value} id={`logo-size-${size.value}`} className="peer sr-only" />
                      <Label
                        htmlFor={`logo-size-${size.value}`}
                        className="flex items-center justify-center rounded-md border-2 border-muted bg-card px-2 py-1 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary cursor-pointer text-xs font-bold transition-all"
                      >
                        {size.label}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
