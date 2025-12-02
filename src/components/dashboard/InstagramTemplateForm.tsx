import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Upload, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface InstagramTemplateFormProps {
  onGenerate: (formData: InstagramTemplateData) => void;
  isGenerating: boolean;
  dishName?: string | null;
}

export interface InstagramTemplateData {
  logo?: string | null;
  dishName: string;
  normalPrice?: string;
  promoPrice?: string;
  customText?: string;
  logoPosition: "top-left" | "top-right" | "bottom-left" | "bottom-right" | "center";
  template: "minimalist" | "promotion" | "menu" | "premium";
}

export const InstagramTemplateForm = ({ onGenerate, isGenerating, dishName }: InstagramTemplateFormProps) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState<InstagramTemplateData>({
    logo: null,
    dishName: dishName || "",
    normalPrice: "",
    promoPrice: "",
    customText: "",
    logoPosition: "top-left",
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
      };
      reader.readAsDataURL(file);
    }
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
    { value: "minimalist", label: "Minimalista", description: "Clean e elegante" },
    { value: "promotion", label: "Promoção", description: "Destaque de ofertas" },
    { value: "menu", label: "Menu", description: "Estilo cardápio" },
    { value: "premium", label: "Premium", description: "Sofisticado e luxuoso" },
  ];

  const logoPositions = [
    { value: "top-left", label: "Superior Esquerdo" },
    { value: "top-right", label: "Superior Direito" },
    { value: "bottom-left", label: "Inferior Esquerdo" },
    { value: "bottom-right", label: "Inferior Direito" },
    { value: "center", label: "Centro" },
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Template Selection */}
      <div className="space-y-3">
        <Label className="text-base font-semibold">Estilo Visual</Label>
        <RadioGroup
          value={formData.template}
          onValueChange={(value) => setFormData({ ...formData, template: value as any })}
          className="grid grid-cols-2 gap-3"
        >
          {templates.map((template) => (
            <div key={template.value}>
              <RadioGroupItem
                value={template.value}
                id={template.value}
                className="peer sr-only"
              />
              <Label
                htmlFor={template.value}
                className="flex flex-col items-center justify-center rounded-lg border-2 border-muted bg-card p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary cursor-pointer transition-all"
              >
                <span className="font-semibold">{template.label}</span>
                <span className="text-xs text-muted-foreground">{template.description}</span>
              </Label>
            </div>
          ))}
        </RadioGroup>
      </div>

      {/* Logo Upload */}
      <div className="space-y-3">
        <Label htmlFor="logo">Logo do Restaurante (opcional)</Label>
        <div className="flex items-center gap-3">
          <Input
            id="logo"
            type="file"
            accept="image/*"
            onChange={handleLogoUpload}
            className="hidden"
          />
          <Label
            htmlFor="logo"
            className="flex items-center gap-2 px-4 py-2 border rounded-lg cursor-pointer hover:bg-accent transition-colors"
          >
            <Upload className="h-4 w-4" />
            {logoPreview ? "Trocar Logo" : "Upload Logo"}
          </Label>
          {logoPreview && (
            <div className="w-16 h-16 rounded-lg overflow-hidden border">
              <img src={logoPreview} alt="Logo preview" className="w-full h-full object-contain" />
            </div>
          )}
        </div>
        <p className="text-xs text-muted-foreground">Tamanho máximo: 2MB</p>
      </div>

      {/* Logo Position */}
      {logoPreview && (
        <div className="space-y-3">
          <Label>Posição do Logo</Label>
          <RadioGroup
            value={formData.logoPosition}
            onValueChange={(value) => setFormData({ ...formData, logoPosition: value as any })}
            className="grid grid-cols-2 gap-2"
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
                  className="flex items-center justify-center rounded-md border-2 border-muted bg-card px-3 py-2 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary cursor-pointer text-sm transition-all"
                >
                  {position.label}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>
      )}

      {/* Dish Name */}
      <div className="space-y-2">
        <Label htmlFor="dishName">Nome do Prato *</Label>
        <Input
          id="dishName"
          value={formData.dishName}
          onChange={(e) => setFormData({ ...formData, dishName: e.target.value })}
          placeholder="Ex: Hambúrguer Artesanal"
          maxLength={50}
        />
      </div>

      {/* Prices */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="normalPrice">Preço Normal (opcional)</Label>
          <Input
            id="normalPrice"
            value={formData.normalPrice}
            onChange={(e) => setFormData({ ...formData, normalPrice: e.target.value })}
            placeholder="R$ 45,00"
            maxLength={20}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="promoPrice">Preço Promocional (opcional)</Label>
          <Input
            id="promoPrice"
            value={formData.promoPrice}
            onChange={(e) => setFormData({ ...formData, promoPrice: e.target.value })}
            placeholder="R$ 35,00"
            maxLength={20}
          />
        </div>
      </div>

      {/* Custom Text */}
      <div className="space-y-2">
        <Label htmlFor="customText">Texto Customizado (opcional)</Label>
        <Textarea
          id="customText"
          value={formData.customText}
          onChange={(e) => setFormData({ ...formData, customText: e.target.value })}
          placeholder="Texto adicional para a foto..."
          maxLength={50}
          rows={2}
        />
        <p className="text-xs text-muted-foreground">
          {formData.customText?.length || 0}/50 caracteres
        </p>
      </div>

      {/* Submit Button */}
      <Button type="submit" disabled={isGenerating} className="w-full">
        <Sparkles className="h-4 w-4 mr-2" />
        {isGenerating ? "Gerando..." : "Gerar Foto Instagram"}
      </Button>
    </form>
  );
};
