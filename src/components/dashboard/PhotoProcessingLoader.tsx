import { useEffect, useState } from "react";
import { Loader2, Camera, Sparkles, Palette, Focus, Clock, Lightbulb } from "lucide-react";
import { Progress } from "@/components/ui/progress";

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

const tips = [
  "A IA está analisando cada detalhe da sua foto",
  "Melhorando iluminação e cores profissionalmente",
  "Boas fotos de comida aumentam vendas em até 30%!",
  "Nossa IA foi treinada com milhares de fotos profissionais",
  "Ajustando texturas para destacar o apetite visual",
];

const ESTIMATED_TIME_MIN = 30;
const ESTIMATED_TIME_MAX = 45;

export const PhotoProcessingLoader = ({ dishName }: PhotoProcessingLoaderProps) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [currentTip, setCurrentTip] = useState(0);
  const [elapsedTime, setElapsedTime] = useState(0);

  // Step rotation
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % processingSteps.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Tip rotation
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTip((prev) => (prev + 1) % tips.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Elapsed time counter
  useEffect(() => {
    const timer = setInterval(() => {
      setElapsedTime((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Calculate estimated progress (max 95% until complete)
  const estimatedProgress = Math.min((elapsedTime / ESTIMATED_TIME_MAX) * 100, 95);

  const CurrentIcon = processingSteps[currentStep].icon;

  return (
    <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/70 to-black/80 flex items-center justify-center backdrop-blur-sm">
      <div className="text-center text-white px-4 max-w-xs w-full">
        {/* Animated Icon */}
        <div className="relative mb-4">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 rounded-full bg-primary/20 animate-ping" />
          </div>
          <div className="relative flex items-center justify-center">
            <CurrentIcon className="h-12 w-12 text-primary animate-pulse" />
          </div>
        </div>
        
        {/* Title */}
        <div className="space-y-1 animate-fade-in mb-4">
          <p className="text-lg font-semibold">
            {dishName ? `Otimizando ${dishName}` : "Otimizando foto"}
          </p>
          <p className="text-sm text-white/70">
            Por favor, aguarde
          </p>
        </div>

        {/* Time Info */}
        <div className="bg-white/10 rounded-lg p-3 mb-4 space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-1.5 text-white/80">
              <Clock className="h-3.5 w-3.5" />
              Estimativa:
            </span>
            <span className="font-medium">{ESTIMATED_TIME_MIN}-{ESTIMATED_TIME_MAX}s</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-white/80">Tempo decorrido:</span>
            <span className="font-medium tabular-nums">{elapsedTime}s</span>
          </div>
          
          {/* Progress Bar */}
          <div className="pt-1">
            <Progress value={estimatedProgress} className="h-2 bg-white/20" />
          </div>
        </div>

        {/* Current Step */}
        <p className="text-sm text-white/80 flex items-center justify-center gap-2 mb-4">
          <Loader2 className="h-4 w-4 animate-spin" />
          {processingSteps[currentStep].message}
        </p>

        {/* Step Indicators */}
        <div className="flex justify-center gap-1.5 mb-4">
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

        {/* Rotating Tip */}
        <div className="bg-primary/20 rounded-lg p-3 animate-fade-in">
          <p className="text-xs text-white/90 flex items-start gap-2">
            <Lightbulb className="h-4 w-4 flex-shrink-0 text-primary" />
            <span className="text-left">{tips[currentTip]}</span>
          </p>
        </div>
      </div>
    </div>
  );
};
