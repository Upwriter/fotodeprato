import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import { useEffect } from "react";

interface Combo {
  id: string;
  combo_name: string | null;
  source_photo_ids: string[];
  combo_url: string | null;
  status: string;
  created_at: string;
  processing_error: string | null;
  instagram_captions?: string[] | null;
  instagram_optimized_url?: string | null;
}

export const useCombos = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const combosQuery = useQuery({
    queryKey: ["combos", user?.id],
    queryFn: async () => {
      if (!user) return [];
      
      const { data, error } = await supabase
        .from("combo_photos")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data as Combo[];
    },
    enabled: !!user,
  });

  // Real-time subscription for combo updates
  useEffect(() => {
    if (!user) return;

    const channel = supabase
      .channel("combo-changes")
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "combo_photos",
          filter: `user_id=eq.${user.id}`,
        },
        (payload) => {
          const updatedCombo = payload.new as Combo;
          
          if (updatedCombo.status === "completed") {
            toast.success("Combo pronto!", {
              description: `${updatedCombo.combo_name || "Seu combo"} foi criado com sucesso!`,
            });
          } else if (updatedCombo.status === "failed") {
            toast.error("Erro ao criar combo", {
              description: updatedCombo.processing_error || "Tente novamente",
            });
          }
          
          queryClient.invalidateQueries({ queryKey: ["combos"] });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user, queryClient]);

  const createComboMutation = useMutation({
    mutationFn: async ({ photoIds, comboName, newFiles }: { photoIds: string[]; comboName: string; newFiles?: File[] }) => {
      if (!user) throw new Error("User not authenticated");

      // Convert new files to base64 if present
      let newPhotoFiles: string[] | undefined;
      if (newFiles && newFiles.length > 0) {
        newPhotoFiles = await Promise.all(
          newFiles.map(file => new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result as string);
            reader.onerror = reject;
            reader.readAsDataURL(file);
          }))
        );
      }

      const { data, error } = await supabase.functions.invoke("create-combo-photo", {
        body: { photoIds, comboName, newPhotoFiles },
      });

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["combos"] });
      toast.success("Combo em processamento!", {
        description: "Aguarde enquanto criamos sua composição profissional",
      });
    },
    onError: (error: Error) => {
      console.error("Error creating combo:", error);
      toast.error(error.message || "Erro ao criar combo");
    },
  });

  const deleteComboMutation = useMutation({
    mutationFn: async (comboId: string) => {
      if (!user) throw new Error("User not authenticated");

      const { error } = await supabase
        .from("combo_photos")
        .delete()
        .eq("id", comboId)
        .eq("user_id", user.id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["combos"] });
      toast.success("Combo excluído");
    },
    onError: (error: Error) => {
      console.error("Error deleting combo:", error);
      toast.error("Erro ao excluir combo");
    },
  });

  const retryComboMutation = useMutation({
    mutationFn: async (comboId: string) => {
      if (!user) throw new Error("User not authenticated");

      // Get combo details
      const { data: combo, error: fetchError } = await supabase
        .from("combo_photos")
        .select("*")
        .eq("id", comboId)
        .single();

      if (fetchError) throw fetchError;
      if (!combo) throw new Error("Combo not found");

      // Update status to processing
      const { error: updateError } = await supabase
        .from("combo_photos")
        .update({ 
          status: "processing",
          processing_error: null 
        })
        .eq("id", comboId);

      if (updateError) throw updateError;

      // Trigger combo creation again with existing data
      const { error: functionError } = await supabase.functions.invoke("create-combo-photo", {
        body: { 
          photoIds: combo.source_photo_ids,
          comboName: combo.combo_name || "Combo",
          retryComboId: comboId // Pass the existing combo ID to update
        },
      });

      if (functionError) throw functionError;

      return combo;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["combos"] });
      toast.success("Recriando combo", {
        description: "Aguarde enquanto processamos novamente sua composição",
      });
    },
    onError: (error: Error) => {
      console.error("Error retrying combo:", error);
      toast.error("Erro ao reprocessar combo");
    },
  });

  return {
    combos: combosQuery.data || [],
    isLoading: combosQuery.isLoading,
    createCombo: createComboMutation.mutateAsync,
    isCreating: createComboMutation.isPending,
    deleteCombo: deleteComboMutation.mutateAsync,
    isDeleting: deleteComboMutation.isPending,
    retryCombo: retryComboMutation.mutateAsync,
    isRetrying: retryComboMutation.isPending,
  };
};