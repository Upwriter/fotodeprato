import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Badge } from "@/components/ui/badge";
import { Sparkles } from "lucide-react";

export type BackgroundType = "none" | "rustic_wood" | "white_marble" | "neutral_concrete" | "dark_stone";

interface BackgroundOption {
  id: BackgroundType;
  name: string;
  description: string;
  previewGradient: string;
}

const backgrounds: BackgroundOption[] = [
  {
    id: "none",
    name: "Sem Alteração",
    description: "Mantém o fundo original",
    previewGradient: "bg-gradient-to-br from-gray-100 to-gray-200"
  },
  {
    id: "rustic_wood",
    name: "Madeira Rústica",
    description: "Fundo de madeira escura e texturizada",
    previewGradient: "bg-gradient-to-br from-amber-900 to-amber-950"
  },
  {
    id: "white_marble",
    name: "Mármore Branco",
    description: "Fundo de mármore branco elegante",
    previewGradient: "bg-gradient-to-br from-gray-50 to-gray-100"
  },
  {
    id: "neutral_concrete",
    name: "Concreto Neutro",
    description: "Fundo de concreto moderno e minimalista",
    previewGradient: "bg-gradient-to-br from-gray-400 to-gray-500"
  },
  {
    id: "dark_stone",
    name: "Pedra Escura",
    description: "Fundo de pedra preta sofisticada",
    previewGradient: "bg-gradient-to-br from-gray-800 to-black"
  }
];

interface BackgroundSelectorProps {
  value: BackgroundType;
  onChange: (value: BackgroundType) => void;
  disabled?: boolean;
}

export const BackgroundSelector = ({ value, onChange, disabled }: BackgroundSelectorProps) => {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <Label className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-primary" />
          Fundo da Foto
        </Label>
        <Badge variant="secondary" className="text-xs">
          Plano Pro
        </Badge>
      </div>
      
      <RadioGroup
        value={value}
        onValueChange={(val) => onChange(val as BackgroundType)}
        disabled={disabled}
        className="grid grid-cols-2 gap-3"
      >
        {backgrounds.map((bg) => (
          <Label
            key={bg.id}
            htmlFor={bg.id}
            className={`flex flex-col gap-2 rounded-lg border-2 p-3 cursor-pointer transition-all ${
              value === bg.id
                ? "border-primary bg-primary/5"
                : "border-border hover:border-primary/50"
            } ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
          >
            <div className="flex items-start gap-3">
              <RadioGroupItem value={bg.id} id={bg.id} className="mt-0.5" />
              <div className="flex-1 space-y-1">
                <p className="text-sm font-medium leading-none">{bg.name}</p>
                <p className="text-xs text-muted-foreground">{bg.description}</p>
              </div>
            </div>
            <div className={`h-12 w-full rounded ${bg.previewGradient}`} />
          </Label>
        ))}
      </RadioGroup>
    </div>
  );
};
