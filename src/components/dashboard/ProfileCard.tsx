import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { User, Camera, Loader, Pencil, Check, X } from "lucide-react";
import { useRef, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";

interface ProfileCardProps {
  restaurantName: string;
  cuisineType: string;
  avatarUrl?: string | null;
  userId?: string;
  onAvatarUpdate?: (newUrl: string) => void;
}

export const ProfileCard = ({ 
  restaurantName, 
  cuisineType, 
  avatarUrl, 
  userId,
  onAvatarUpdate 
}: ProfileCardProps) => {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [currentAvatarUrl, setCurrentAvatarUrl] = useState(avatarUrl);
  
  // Edit mode states
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [editedName, setEditedName] = useState(restaurantName);
  const [editedCuisine, setEditedCuisine] = useState(cuisineType);

  const initials = restaurantName
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !userId) return;

    if (!file.type.startsWith("image/")) {
      toast({
        title: "Arquivo inválido",
        description: "Por favor, selecione uma imagem.",
        variant: "destructive",
      });
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      toast({
        title: "Imagem muito grande",
        description: "A imagem deve ter no máximo 2MB.",
        variant: "destructive",
      });
      return;
    }

    setIsUploading(true);

    try {
      const fileExt = file.name.split(".").pop();
      const fileName = `${userId}/avatar-${Date.now()}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from("avatars")
        .upload(fileName, file, {
          upsert: true,
        });

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from("avatars")
        .getPublicUrl(fileName);

      const { error: updateError } = await supabase
        .from("profiles")
        .update({ avatar_url: publicUrl })
        .eq("id", userId);

      if (updateError) throw updateError;

      setCurrentAvatarUrl(publicUrl);
      onAvatarUpdate?.(publicUrl);
      queryClient.invalidateQueries({ queryKey: ["profile"] });

      toast({
        title: "Foto atualizada!",
        description: "Sua foto de perfil foi alterada com sucesso.",
      });
    } catch (error: any) {
      console.error("Error uploading avatar:", error);
      toast({
        title: "Erro ao enviar foto",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleStartEditing = () => {
    setEditedName(restaurantName);
    setEditedCuisine(cuisineType);
    setIsEditing(true);
  };

  const handleCancelEditing = () => {
    setEditedName(restaurantName);
    setEditedCuisine(cuisineType);
    setIsEditing(false);
  };

  const handleSaveEditing = async () => {
    if (!userId) return;

    const trimmedName = editedName.trim();
    const trimmedCuisine = editedCuisine.trim();

    if (!trimmedName) {
      toast({
        title: "Nome obrigatório",
        description: "O nome do restaurante não pode estar vazio.",
        variant: "destructive",
      });
      return;
    }

    if (!trimmedCuisine) {
      toast({
        title: "Tipo de cozinha obrigatório",
        description: "O tipo de cozinha não pode estar vazio.",
        variant: "destructive",
      });
      return;
    }

    if (trimmedName.length > 100) {
      toast({
        title: "Nome muito longo",
        description: "O nome deve ter no máximo 100 caracteres.",
        variant: "destructive",
      });
      return;
    }

    if (trimmedCuisine.length > 50) {
      toast({
        title: "Tipo de cozinha muito longo",
        description: "O tipo de cozinha deve ter no máximo 50 caracteres.",
        variant: "destructive",
      });
      return;
    }

    setIsSaving(true);

    try {
      const { error } = await supabase
        .from("profiles")
        .update({ 
          restaurant_name: trimmedName,
          cuisine_type: trimmedCuisine 
        })
        .eq("id", userId);

      if (error) throw error;

      queryClient.invalidateQueries({ queryKey: ["profile"] });
      setIsEditing(false);

      toast({
        title: "Perfil atualizado!",
        description: "Suas informações foram salvas com sucesso.",
      });
    } catch (error: any) {
      console.error("Error updating profile:", error);
      toast({
        title: "Erro ao salvar",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Card className="shadow-card">
      <CardContent className="p-4 sm:p-6">
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Avatar with upload */}
          <div className="relative group flex-shrink-0">
            <Avatar className="h-14 w-14 sm:h-20 sm:w-20">
              <AvatarImage src={currentAvatarUrl || undefined} alt={restaurantName} />
              <AvatarFallback className="bg-primary text-primary-foreground text-lg sm:text-xl">
                {initials}
              </AvatarFallback>
            </Avatar>
            
            {userId && (
              <button
                onClick={handleAvatarClick}
                disabled={isUploading}
                className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                aria-label="Alterar foto de perfil"
              >
                {isUploading ? (
                  <Loader className="h-5 w-5 sm:h-6 sm:w-6 text-white animate-spin" />
                ) : (
                  <Camera className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                )}
              </button>
            )}
            
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>
          
          {/* Profile Info */}
          <div className="flex-1 min-w-0">
            {isEditing ? (
              <div className="space-y-2">
                <Input
                  value={editedName}
                  onChange={(e) => setEditedName(e.target.value)}
                  placeholder="Nome do restaurante"
                  maxLength={100}
                  className="h-8 text-sm sm:text-base font-bold"
                  autoFocus
                />
                <Input
                  value={editedCuisine}
                  onChange={(e) => setEditedCuisine(e.target.value)}
                  placeholder="Tipo de cozinha"
                  maxLength={50}
                  className="h-8 text-sm"
                />
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    onClick={handleSaveEditing}
                    disabled={isSaving}
                    className="h-7 text-xs"
                  >
                    {isSaving ? (
                      <Loader className="h-3 w-3 animate-spin" />
                    ) : (
                      <Check className="h-3 w-3" />
                    )}
                    <span className="ml-1">Salvar</span>
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={handleCancelEditing}
                    disabled={isSaving}
                    className="h-7 text-xs"
                  >
                    <X className="h-3 w-3" />
                    <span className="ml-1">Cancelar</span>
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h2 className="text-lg sm:text-2xl font-bold text-foreground truncate">
                    {restaurantName}
                  </h2>
                  <p className="text-muted-foreground flex items-center gap-2 text-xs sm:text-base">
                    <User className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                    <span className="truncate">{cuisineType}</span>
                  </p>
                </div>
                {userId && (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={handleStartEditing}
                    className="h-8 w-8 p-0 flex-shrink-0"
                    aria-label="Editar perfil"
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
