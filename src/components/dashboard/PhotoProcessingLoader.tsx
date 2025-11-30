import { useEffect, useState } from "react";
import { Loader2, Camera, Sparkles, Palette, Focus } from "lucide-react";

interface PhotoProcessingLoaderProps {
  dishName?: string;
}

const processingSteps = [
  { icon: Camera, message: "Analisando composição da foto..." },
  { icon: Focus, message: "Detectando elementos principais..." },
  { icon: Palette, message: "Ajustando cores e contraste..." },
  { icon: Sparkles, message: "Aplicando melhorias de IA..." },
  { icon: Camera, message: "Finalizando otimização..." },
];

export const PhotoProcessingLoader = ({ dishName }: PhotoProcessingLoaderProps) => {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % processingSteps.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const CurrentIcon = processingSteps[currentStep].icon;

  return (
    <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/60 to-black/70 flex items-center justify-center backdrop-blur-sm">
      <div className="text-center text-white px-4 max-w-xs">
        <div className="relative mb-4">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 rounded-full bg-primary/20 animate-ping" />
          </div>
          <div className="relative flex items-center justify-center">
            <CurrentIcon className="h-12 w-12 text-primary animate-pulse" />
          </div>
        </div>
        
        <div className="space-y-2 animate-fade-in">
          <p className="text-lg font-semibold">
            {dishName ? `Otimizando ${dishName}` : "Otimizando foto"}
          </p>
          <p className="text-sm text-white/80 flex items-center justify-center gap-2">
            <Loader2 className="h-4 w-4 animate-spin" />
            {processingSteps[currentStep].message}
          </p>
        </div>

        <div className="mt-4 flex justify-center gap-1.5">
          {processingSteps.map((_, index) => (
            <div
              key={index}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                index === currentStep
                  ? "w-8 bg-primary"
                  : index < currentStep
                  ? "w-1.5 bg-primary/60"
                  : "w-1.5 bg-white/30"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
