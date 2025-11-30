import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

export const usePhotos = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const photosQuery = useQuery({
    queryKey: ["photos", user?.id],
    queryFn: async () => {
      if (!user) throw new Error("Not authenticated");

      const { data, error } = await supabase
        .from("photos")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data;
    },
    enabled: !!user,
  });

  const uploadMutation = useMutation({
    mutationFn: async ({ file, dishName, backgroundType }: { file: File; dishName: string; backgroundType?: string }) => {
      if (!user) throw new Error("Not authenticated");

      // Upload original image
      const fileName = `${user.id}/original-${Date.now()}-${file.name}`;
      const { error: uploadError } = await supabase.storage
        .from("photos")
        .upload(fileName, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from("photos")
        .getPublicUrl(fileName);

      // Create photo record
      const { data: photo, error: insertError } = await supabase
        .from("photos")
        .insert({
          user_id: user.id,
          original_url: publicUrl,
          dish_name: dishName,
          background_type: backgroundType || "none",
          status: "pending",
        })
        .select()
        .single();

      if (insertError) throw insertError;

      // Trigger optimization via edge function
      const { error: functionError } = await supabase.functions.invoke("optimize-photo", {
        body: {
          photoId: photo.id,
          imageUrl: publicUrl,
          backgroundType: backgroundType || "none",
        },
      });

      if (functionError) throw functionError;

      return photo;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["photos"] });
      queryClient.invalidateQueries({ queryKey: ["profile"] });
      toast({
        title: "Foto enviada!",
        description: "Sua foto está sendo otimizada pela IA. Isso pode levar alguns segundos.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Erro ao enviar foto",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (photoId: string) => {
      if (!user) throw new Error("Not authenticated");

      const { error } = await supabase
        .from("photos")
        .delete()
        .eq("id", photoId)
        .eq("user_id", user.id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["photos"] });
      toast({
        title: "Foto deletada",
        description: "Sua foto foi removida com sucesso.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Erro ao deletar foto",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  return {
    photos: photosQuery.data ?? [],
    isLoading: photosQuery.isLoading,
    uploadPhoto: uploadMutation.mutate,
    isUploading: uploadMutation.isPending,
    deletePhoto: deleteMutation.mutate,
    isDeleting: deleteMutation.isPending,
  };
};