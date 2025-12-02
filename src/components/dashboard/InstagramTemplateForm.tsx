import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Upload, Sparkles, Image as ImageIcon, X, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useSavedLogos } from "@/hooks/useSavedLogos";
import minimalistExample from "@/assets/templates/minimalist-example.jpg";
import promotionExample from "@/assets/templates/promotion-example.jpg";
import menuExample from "@/assets/templates/menu-example.jpg";
import premiumExample from "@/assets/templates/premium-example.jpg";

interface InstagramTemplateFormProps {
  onGenerate: (formData: InstagramTemplateData) => void;
  isGenerating: boolean;
  dishName?: string | null;
  photoUrl?: string;
}

export interface InstagramTemplateData {
  logo?: string | null;
  dishName: string;
  normalPrice?: string;
  promoPrice?: string;
  customText?: string;
  logoPosition: "top-left" | "top-right" | "bottom-left" | "bottom-right" | "center";
  logoSize: "small" | "medium" | "large";
  logoRotation: "0" | "90" | "180" | "270";
  logoOpacity: "25" | "50" | "75" | "100";
  logoRounded: boolean;
  template: "minimalist" | "promotion" | "menu" | "premium";
}

export const InstagramTemplateForm = ({ onGenerate, isGenerating, dishName, photoUrl }: InstagramTemplateFormProps) => {
  const { toast } = useToast();
  const { savedLogos, saveLogo, deleteLogo } = useSavedLogos();
  const [formData, setFormData] = useState<InstagramTemplateData>({
    logo: null,
    dishName: dishName || "",
    normalPrice: "",
    promoPrice: "",
    customText: "",
    logoPosition: "top-left",
    logoSize: "medium",
    logoRotation: "0",
    logoOpacity: "100",
    logoRounded: false,
    template: "minimalist",
  });
  const [logoPreview, setLogoPreview] = useState<string | null>(null);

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
        setFormData({ ...formData, logo: base64 });
        // Save logo to localStorage
        saveLogo(base64);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSelectSavedLogo = (base64: string) => {
    setLogoPreview(base64);
    setFormData({ ...formData, logo: base64 });
    toast({
      title: "Logo selecionado",
      description: "Logo carregado da galeria",
    });
  };

  const handleDeleteSavedLogo = (logoId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    deleteLogo(logoId);
    toast({
      title: "Logo removido",
      description: "Logo removido da galeria",
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.dishName.trim()) {
      toast({
        title: "Nome do prato obrigatório",
        description: "Por favor, preencha o nome do prato",
        variant: "destructive",
      });
      return;
    }

    if (formData.customText && formData.customText.length > 50) {
      toast({
        title: "Texto muito longo",
        description: "O texto customizado deve ter no máximo 50 caracteres",
        variant: "destructive",
      });
      return;
    }

    onGenerate(formData);
  };

  const templates = [
    { value: "minimalist", label: "Minimalista", description: "Clean e elegante", color: "bg-gray-100 text-gray-800" },
    { value: "promotion", label: "Promoção", description: "Destaque de ofertas", color: "bg-red-500 text-white" },
    { value: "menu", label: "Menu", description: "Estilo cardápio", color: "bg-amber-700 text-white" },
    { value: "premium", label: "Premium", description: "Sofisticado e luxuoso", color: "bg-yellow-600 text-black" },
  ];

  const logoPositions = [
    { value: "top-left", label: "Superior Esquerdo" },
    { value: "top-right", label: "Superior Direito" },
    { value: "bottom-left", label: "Inferior Esquerdo" },
    { value: "bottom-right", label: "Inferior Direito" },
    { value: "center", label: "Centro" },
  ];

  const logoSizes = [
    { value: "small", label: "Pequeno", description: "8-10% da largura" },
    { value: "medium", label: "Médio", description: "12-15% da largura" },
    { value: "large", label: "Grande", description: "18-22% da largura" },
  ];

  const logoRotations = [
    { value: "0", label: "0°" },
    { value: "90", label: "90°" },
    { value: "180", label: "180°" },
    { value: "270", label: "270°" },
  ];

  const logoOpacities = [
    { value: "25", label: "25%" },
    { value: "50", label: "50%" },
    { value: "75", label: "75%" },
    { value: "100", label: "100%" },
  ];

  const templateExamples = [
    { value: "minimalist", image: minimalistExample },
    { value: "promotion", image: promotionExample },
    { value: "menu", image: menuExample },
    { value: "premium", image: premiumExample },
  ];

  // Get logo position styles
  const getLogoPositionStyles = () => {
    const positionStyles = {
      "top-left": "top-2 left-2",
      "top-right": "top-2 right-2",
      "bottom-left": "bottom-2 left-2",
      "bottom-right": "bottom-2 right-2",
      "center": "top-2 left-1/2 -translate-x-1/2"
    };
    return positionStyles[formData.logoPosition];
  };

  // Get logo size styles
  const getLogoSizeStyles = () => {
    const sizeStyles = {
      "small": "w-[8%]",
      "medium": "w-[12%]",
      "large": "w-[18%]"
    };
    return sizeStyles[formData.logoSize];
  };

  // Get logo transform styles
  const getLogoTransformStyles = () => {
    const rotation = `rotate(${formData.logoRotation}deg)`;
    const opacity = parseInt(formData.logoOpacity) / 100;
    const rounded = formData.logoRounded ? "rounded-full" : "rounded-md";
    
    return {
      transform: rotation,
      opacity: opacity,
      className: rounded
    };
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Preview Section */}
      <div className="space-y-2 order-2 lg:order-1">
        <Label className="text-sm font-semibold">Preview</Label>
        <div className="relative aspect-square w-full max-w-[400px] mx-auto bg-muted rounded-lg overflow-hidden border-2 border-border">
          {photoUrl ? (
            <img 
              src={photoUrl} 
              alt="Preview" 
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-center space-y-2">
                <ImageIcon className="h-16 w-16 mx-auto text-muted-foreground/50" />
                <p className="text-sm text-muted-foreground">Foto do prato</p>
              </div>
            </div>
          )}
          
          {/* Logo Preview Overlay */}
          {logoPreview && (
            <div 
              className={`absolute ${getLogoPositionStyles()} ${getLogoSizeStyles()} animate-fade-in`}
              style={{ 
                transform: getLogoTransformStyles().transform,
                opacity: getLogoTransformStyles().opacity 
              }}
            >
              <div className={`w-full h-auto bg-white/90 backdrop-blur-sm ${getLogoTransformStyles().className} p-1 shadow-lg`}>
                <img 
                  src={logoPreview} 
                  alt="Logo preview" 
                  className={`w-full h-auto object-contain ${getLogoTransformStyles().className}`}
                />
              </div>
            </div>
          )}

          {/* Text Overlays Preview */}
          {formData.dishName && (
            <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-sm text-white p-3 rounded-md animate-fade-in">
              <p className="font-bold text-sm">{formData.dishName}</p>
              {(formData.normalPrice || formData.promoPrice) && (
                <div className="flex gap-2 items-center mt-1">
                  {formData.normalPrice && (
                    <span className="text-xs line-through opacity-70">{formData.normalPrice}</span>
                  )}
                  {formData.promoPrice && (
                    <span className="text-xs font-bold text-green-400">{formData.promoPrice}</span>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Template Style Indicator */}
          <div className="absolute top-2 left-2 right-2 flex items-start justify-between gap-2">
            {/* Current template badge */}
            <div className={`px-2 py-1 rounded-md text-xs font-bold shadow-lg ${templates.find(t => t.value === formData.template)?.color || 'bg-muted'}`}>
              Estilo: {templates.find(t => t.value === formData.template)?.label}
            </div>
            
            {/* Template example thumbnail */}
            <div className="w-14 h-14 rounded-md border-2 border-white shadow-lg overflow-hidden">
              <img 
                src={templateExamples.find(t => t.value === formData.template)?.image}
                alt="Exemplo do estilo"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Template description overlay */}
          <div className="absolute top-20 right-2 max-w-[120px] bg-black/70 backdrop-blur-sm text-white px-2 py-1 rounded text-[10px] leading-tight">
            A IA aplicará o estilo <span className="font-bold">{templates.find(t => t.value === formData.template)?.label}</span> na foto
          </div>
        </div>
        <p className="text-xs text-muted-foreground text-center">
          Preview aproximado • A IA aplicará o estilo visual selecionado
        </p>
      </div>

      {/* Form Section */}
      <form onSubmit={handleSubmit} className="space-y-4 order-1 lg:order-2">
      {/* Examples Gallery */}
      <div className="space-y-2">
        <Label className="text-sm font-semibold">Exemplos de Estilos</Label>
        <p className="text-xs text-muted-foreground">Clique em um exemplo para selecionar</p>
        <div className="grid grid-cols-4 gap-2">
          {templateExamples.map((example) => {
            const template = templates.find(t => t.value === example.value);
            return (
              <button
                key={example.value}
                type="button"
                onClick={() => setFormData({ ...formData, template: example.value as any })}
                className={`relative rounded-md overflow-hidden border-2 transition-all hover:scale-105 ${
                  formData.template === example.value
                    ? "border-primary ring-1 ring-primary"
                    : "border-muted"
                }`}
              >
                <img
                  src={example.image}
                  alt={template?.label}
                  className="w-full h-20 object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-1">
                  <p className="text-white font-semibold text-[10px] leading-tight">{template?.label}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Logo Upload */}
      <div className="space-y-2">
        <Label htmlFor="logo" className="text-sm">Logo do Restaurante (opcional)</Label>
        <div className="flex items-center gap-2">
          <Input
            id="logo"
            type="file"
            accept="image/*"
            onChange={handleLogoUpload}
            className="hidden"
          />
          <Label
            htmlFor="logo"
            className="flex items-center gap-2 px-3 py-1.5 text-sm border rounded-md cursor-pointer hover:bg-accent transition-colors"
          >
            <Upload className="h-3 w-3" />
            {logoPreview ? "Trocar" : "Upload"}
          </Label>
          {logoPreview && (
            <div className="w-12 h-12 rounded-md overflow-hidden border">
              <img src={logoPreview} alt="Logo" className="w-full h-full object-contain" />
            </div>
          )}
        </div>

        {/* Saved Logos Gallery */}
        {savedLogos.length > 0 && (
          <div className="space-y-1.5">
            <p className="text-xs text-muted-foreground">Logos salvos (últimos {savedLogos.length}):</p>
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
      </div>

      {/* Logo Position */}
      {logoPreview && (
        <div className="space-y-2">
          <Label className="text-sm">Posição do Logo</Label>
          <RadioGroup
            value={formData.logoPosition}
            onValueChange={(value) => setFormData({ ...formData, logoPosition: value as any })}
            className="grid grid-cols-3 gap-1.5"
          >
            {logoPositions.map((position) => (
              <div key={position.value}>
                <RadioGroupItem
                  value={position.value}
                  id={position.value}
                  className="peer sr-only"
                />
                <Label
                  htmlFor={position.value}
                  className="flex items-center justify-center rounded-md border-2 border-muted bg-card px-2 py-1.5 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary cursor-pointer text-xs transition-all"
                >
                  {position.label}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>
      )}

      {/* Logo Size */}
      {logoPreview && (
        <div className="space-y-2">
          <Label className="text-sm">Tamanho do Logo</Label>
          <RadioGroup
            value={formData.logoSize}
            onValueChange={(value) => setFormData({ ...formData, logoSize: value as any })}
            className="grid grid-cols-3 gap-1.5"
          >
            {logoSizes.map((size) => (
              <div key={size.value}>
                <RadioGroupItem
                  value={size.value}
                  id={`size-${size.value}`}
                  className="peer sr-only"
                />
                <Label
                  htmlFor={`size-${size.value}`}
                  className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-card px-2 py-1.5 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary cursor-pointer transition-all"
                >
                  <span className="text-xs font-medium">{size.label}</span>
                  <span className="text-[9px] text-muted-foreground">{size.description}</span>
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>
      )}

      {/* Logo Rotation */}
      {logoPreview && (
        <div className="space-y-2">
          <Label className="text-sm">Rotação do Logo</Label>
          <RadioGroup
            value={formData.logoRotation}
            onValueChange={(value) => setFormData({ ...formData, logoRotation: value as any })}
            className="grid grid-cols-4 gap-1.5"
          >
            {logoRotations.map((rotation) => (
              <div key={rotation.value}>
                <RadioGroupItem
                  value={rotation.value}
                  id={`rotation-${rotation.value}`}
                  className="peer sr-only"
                />
                <Label
                  htmlFor={`rotation-${rotation.value}`}
                  className="flex items-center justify-center rounded-md border-2 border-muted bg-card px-2 py-1.5 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary cursor-pointer text-xs transition-all"
                >
                  {rotation.label}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>
      )}

      {/* Logo Opacity */}
      {logoPreview && (
        <div className="space-y-2">
          <Label className="text-sm">Opacidade do Logo</Label>
          <RadioGroup
            value={formData.logoOpacity}
            onValueChange={(value) => setFormData({ ...formData, logoOpacity: value as any })}
            className="grid grid-cols-4 gap-1.5"
          >
            {logoOpacities.map((opacity) => (
              <div key={opacity.value}>
                <RadioGroupItem
                  value={opacity.value}
                  id={`opacity-${opacity.value}`}
                  className="peer sr-only"
                />
                <Label
                  htmlFor={`opacity-${opacity.value}`}
                  className="flex items-center justify-center rounded-md border-2 border-muted bg-card px-2 py-1.5 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary cursor-pointer text-xs transition-all"
                >
                  {opacity.label}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>
      )}

      {/* Logo Rounded */}
      {logoPreview && (
        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            id="logoRounded"
            checked={formData.logoRounded}
            onChange={(e) => setFormData({ ...formData, logoRounded: e.target.checked })}
            className="h-4 w-4 rounded border-muted"
          />
          <Label htmlFor="logoRounded" className="text-sm cursor-pointer">
            Bordas Arredondadas
          </Label>
        </div>
      )}

      {/* Dish Name */}
      <div className="space-y-1.5">
        <Label htmlFor="dishName" className="text-sm">Nome do Prato *</Label>
        <Input
          id="dishName"
          value={formData.dishName}
          onChange={(e) => setFormData({ ...formData, dishName: e.target.value })}
          placeholder="Ex: Hambúrguer Artesanal"
          maxLength={50}
          className="h-9"
        />
      </div>

      {/* Prices */}
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label htmlFor="normalPrice" className="text-sm">Preço Normal</Label>
          <Input
            id="normalPrice"
            value={formData.normalPrice}
            onChange={(e) => setFormData({ ...formData, normalPrice: e.target.value })}
            placeholder="R$ 45,00"
            maxLength={20}
            className="h-9"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="promoPrice" className="text-sm">Preço Promo</Label>
          <Input
            id="promoPrice"
            value={formData.promoPrice}
            onChange={(e) => setFormData({ ...formData, promoPrice: e.target.value })}
            placeholder="R$ 35,00"
            maxLength={20}
            className="h-9"
          />
        </div>
      </div>

      {/* Custom Text */}
      <div className="space-y-1.5">
        <Label htmlFor="customText" className="text-sm">Texto Customizado</Label>
        <Textarea
          id="customText"
          value={formData.customText}
          onChange={(e) => setFormData({ ...formData, customText: e.target.value })}
          placeholder="Texto adicional..."
          maxLength={50}
          rows={2}
          className="text-sm"
        />
        <p className="text-[10px] text-muted-foreground">
          {formData.customText?.length || 0}/50
        </p>
      </div>

      {/* Submit Button */}
      <Button type="submit" disabled={isGenerating} className="w-full h-9">
        <Sparkles className="h-3 w-3 mr-2" />
        {isGenerating ? "Gerando..." : "Gerar Foto Instagram"}
      </Button>
    </form>
    </div>
  );
};
