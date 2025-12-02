export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      ai_usage_logs: {
        Row: {
          combo_id: string | null
          created_at: string
          error_message: string | null
          estimated_cost_brl: number
          id: string
          metadata: Json | null
          model_used: string
          operation_type: string
          photo_id: string | null
          status: string
          user_id: string
        }
        Insert: {
          combo_id?: string | null
          created_at?: string
          error_message?: string | null
          estimated_cost_brl?: number
          id?: string
          metadata?: Json | null
          model_used: string
          operation_type: string
          photo_id?: string | null
          status?: string
          user_id: string
        }
        Update: {
          combo_id?: string | null
          created_at?: string
          error_message?: string | null
          estimated_cost_brl?: number
          id?: string
          metadata?: Json | null
          model_used?: string
          operation_type?: string
          photo_id?: string | null
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      combo_photos: {
        Row: {
          combo_name: string | null
          combo_url: string | null
          created_at: string
          id: string
          instagram_captions: string[] | null
          instagram_optimized_url: string | null
          processing_error: string | null
          source_photo_ids: string[]
          status: string
          updated_at: string
          user_id: string
        }
        Insert: {
          combo_name?: string | null
          combo_url?: string | null
          created_at?: string
          id?: string
          instagram_captions?: string[] | null
          instagram_optimized_url?: string | null
          processing_error?: string | null
          source_photo_ids: string[]
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          combo_name?: string | null
          combo_url?: string | null
          created_at?: string
          id?: string
          instagram_captions?: string[] | null
          instagram_optimized_url?: string | null
          processing_error?: string | null
          source_photo_ids?: string[]
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      photos: {
        Row: {
          background_type: string | null
          created_at: string
          dish_name: string | null
          id: string
          instagram_captions: string[] | null
          instagram_optimized_url: string | null
          optimized_url: string | null
          original_url: string
          processing_error: string | null
          status: string
          updated_at: string
          user_id: string
        }
        Insert: {
          background_type?: string | null
          created_at?: string
          dish_name?: string | null
          id?: string
          instagram_captions?: string[] | null
          instagram_optimized_url?: string | null
          optimized_url?: string | null
          original_url: string
          processing_error?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          background_type?: string | null
          created_at?: string
          dish_name?: string | null
          id?: string
          instagram_captions?: string[] | null
          instagram_optimized_url?: string | null
          optimized_url?: string | null
          original_url?: string
          processing_error?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          cuisine_type: string
          id: string
          photos_used_this_month: number
          plan: Database["public"]["Enums"]["plan_type"]
          plan_renew_date: string
          referral_code: string
          referrals_made: number
          referred_by: string | null
          restaurant_name: string
          updated_at: string
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          cuisine_type: string
          id: string
          photos_used_this_month?: number
          plan?: Database["public"]["Enums"]["plan_type"]
          plan_renew_date?: string
          referral_code: string
          referrals_made?: number
          referred_by?: string | null
          restaurant_name: string
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          cuisine_type?: string
          id?: string
          photos_used_this_month?: number
          plan?: Database["public"]["Enums"]["plan_type"]
          plan_renew_date?: string
          referral_code?: string
          referrals_made?: number
          referred_by?: string | null
          restaurant_name?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "profiles_referred_by_fkey"
            columns: ["referred_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      generate_referral_code: { Args: never; Returns: string }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "user"
      plan_type: "free" | "starter" | "pro" | "unlimited"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user"],
      plan_type: ["free", "starter", "pro", "unlimited"],
    },
  },
} as const
