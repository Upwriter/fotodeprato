import { useEffect, useRef } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";

export const usePhotoNotifications = () => {
  const { user } = useAuth();
  const notificationPermissionRef = useRef<NotificationPermission>("default");

  useEffect(() => {
    // Request notification permission on mount
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission().then((permission) => {
        notificationPermissionRef.current = permission;
      });
    } else if ("Notification" in window) {
      notificationPermissionRef.current = Notification.permission;
    }
  }, []);

  useEffect(() => {
    if (!user) return;

    // Subscribe to realtime updates for photos
    const channel = supabase
      .channel('photo-updates')
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'photos',
          filter: `user_id=eq.${user.id}`
        },
        (payload) => {
          const newPhoto = payload.new as any;
          const oldPhoto = payload.old as any;

          // Check if photo just completed processing
          if (
            oldPhoto.status === "processing" &&
            newPhoto.status === "completed" &&
            notificationPermissionRef.current === "granted"
          ) {
            // Send browser notification
            const notification = new Notification("Foto otimizada! 🎉", {
              body: `${newPhoto.dish_name || "Sua foto"} foi processada com sucesso pela IA.`,
              icon: "/favicon.png",
              badge: "/favicon.png",
              tag: `photo-${newPhoto.id}`,
              requireInteraction: false,
            });

            // Auto-close notification after 5 seconds
            setTimeout(() => notification.close(), 5000);

            // Optional: Handle notification click
            notification.onclick = () => {
              window.focus();
              notification.close();
            };
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user]);

  const requestPermission = async () => {
    if ("Notification" in window) {
      const permission = await Notification.requestPermission();
      notificationPermissionRef.current = permission;
      return permission;
    }
    return "denied";
  };

  return {
    hasPermission: notificationPermissionRef.current === "granted",
    requestPermission,
  };
};
