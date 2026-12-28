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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      ai_analyses: {
        Row: {
          created_at: string
          model: string
          payload: NonNullable<Json>
          url: string
          url_hash: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          model: string
          payload: NonNullable<Json>
          url: string
          url_hash: string
        }
        Update: {
          created_at?: string
          model?: string
          payload?: NonNullable<Json>
          url?: string
          url_hash?: string
        }
        Relationships: []
      }
      ai_analysis_usage: {
        Row: {
          created_at: string
          id: string
          listing_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          listing_id?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          listing_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_analysis_usage_listing_id_fkey"
            columns: ["listing_id"]
            isOneToOne: false
            referencedRelation: "listings"
            referencedColumns: ["id"]
          },
        ]
      }
      billing_operations: {
        Row: {
          checkout_attempt: Json | null
          lock_token: string | null
          lock_until: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          checkout_attempt?: Json | null
          lock_token?: string | null
          lock_until?: string | null
          user_id: string
        }
        Update: {
          checkout_attempt?: Json | null
          lock_token?: string | null
          lock_until?: string | null
          user_id?: string
        }
        Relationships: []
      }
      csu_house_calibration: {
        Row: {
          computed_at: string
          median_ratio: number
          sample_count: number
          singleton: boolean
        }
        ComputedFields: never
        Insert: {
          computed_at?: string
          median_ratio: number
          sample_count: number
          singleton?: boolean
        }
        Update: {
          computed_at?: string
          median_ratio?: number
          sample_count?: number
          singleton?: boolean
        }
        Relationships: []
      }
      csu_house_calibration_band: {
        Row: {
          computed_at: string
          factor: number
          median_ratio: number
          sample_count: number
          size_band: string
          typical_area_m2: number | null
        }
        ComputedFields: never
        Insert: {
          computed_at?: string
          factor: number
          median_ratio: number
          sample_count?: number
          size_band: string
          typical_area_m2?: number | null
        }
        Update: {
          computed_at?: string
          factor?: number
          median_ratio?: number
          sample_count?: number
          size_band?: string
          typical_area_m2?: number | null
        }
        Relationships: []
      }
      csu_house_calibration_bands: {
        Row: {
          computed_at: string
          factor: number
          median_ratio: number
          sample_count: number
          size_band: string
          typical_area_m2: number | null
        }
        ComputedFields: never
        Insert: {
          computed_at?: string
          factor: number
          median_ratio: number
          sample_count: number
          size_band: string
          typical_area_m2?: number | null
        }
        Update: {
          computed_at?: string
          factor?: number
          median_ratio?: number
          sample_count?: number
          size_band?: string
          typical_area_m2?: number | null
        }
        Relationships: []
      }
      csu_house_prices_kraj: {
        Row: {
          avg_size_m2: number | null
          band: string | null
          id: number
          kraj: string
          price_2023: number | null
          price_2024: number | null
          price_2025: number | null
          price_avg: number | null
          transfers: number | null
        }
        ComputedFields: never
        Insert: {
          avg_size_m2?: number | null
          band?: string | null
          id?: number
          kraj: string
          price_2023?: number | null
          price_2024?: number | null
          price_2025?: number | null
          price_avg?: number | null
          transfers?: number | null
        }
        Update: {
          avg_size_m2?: number | null
          band?: string | null
          id?: number
          kraj?: string
          price_2023?: number | null
          price_2024?: number | null
          price_2025?: number | null
          price_avg?: number | null
          transfers?: number | null
        }
        Relationships: []
      }
      csu_house_prices_okres: {
        Row: {
          avg_size_m2: number | null
          band: string | null
          band_price_raw: number | null
          band_price_uplifted: number | null
          id: number
          kraj: string
          level: string
          low_sample: boolean
          okres: string | null
          price_2023: number | null
          price_2023_2025: number | null
          price_2024: number | null
          price_2025: number | null
          transfers: number | null
          uplift_factor: number | null
        }
        ComputedFields: never
        Insert: {
          avg_size_m2?: number | null
          band?: string | null
          band_price_raw?: number | null
          band_price_uplifted?: number | null
          id?: number
          kraj: string
          level: string
          low_sample?: boolean
          okres?: string | null
          price_2023?: number | null
          price_2023_2025?: number | null
          price_2024?: number | null
          price_2025?: number | null
          transfers?: number | null
          uplift_factor?: number | null
        }
        Update: {
          avg_size_m2?: number | null
          band?: string | null
          band_price_raw?: number | null
          band_price_uplifted?: number | null
          id?: number
          kraj?: string
          level?: string
          low_sample?: boolean
          okres?: string | null
          price_2023?: number | null
          price_2023_2025?: number | null
          price_2024?: number | null
          price_2025?: number | null
          transfers?: number | null
          uplift_factor?: number | null
        }
        Relationships: []
      }
      email_log: {
        Row: {
          created_at: string
          error: string | null
          id: string
          listings_count: number
          search_id: string | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error?: string | null
          id?: string
          listings_count?: number
          search_id?: string | null
          status: string
          user_id: string
        }
        Update: {
          created_at?: string
          error?: string | null
          id?: string
          listings_count?: number
          search_id?: string | null
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      listings: {
        Row: {
          area_m2: number | null
          area_type: string | null
          city: string | null
          deal_type: string | null
          description_snippet: string | null
          external_id: string
          first_seen_at: string
          flags: NonNullable<Json>
          house_subtype: string | null
          id: string
          image_url: string | null
          is_active: boolean
          kraj: string | null
          land_area_m2: number | null
          last_seen_at: string
          ownership: string | null
          ownership_confidence: string | null
          price: number | null
          price_per_m2: number | null
          property_type: string | null
          raw_data: NonNullable<Json>
          source: string
          title: string | null
          url: string
        }
        ComputedFields: never
        Insert: {
          area_m2?: number | null
          area_type?: string | null
          city?: string | null
          deal_type?: string | null
          description_snippet?: string | null
          external_id: string
          first_seen_at?: string
          flags?: NonNullable<Json>
          house_subtype?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          kraj?: string | null
          land_area_m2?: number | null
          last_seen_at?: string
          ownership?: string | null
          ownership_confidence?: string | null
          price?: number | null
          price_per_m2?: never
          property_type?: string | null
          raw_data?: NonNullable<Json>
          source: string
          title?: string | null
          url: string
        }
        Update: {
          area_m2?: number | null
          area_type?: string | null
          city?: string | null
          deal_type?: string | null
          description_snippet?: string | null
          external_id?: string
          first_seen_at?: string
          flags?: NonNullable<Json>
          house_subtype?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          kraj?: string | null
          land_area_m2?: number | null
          last_seen_at?: string
          ownership?: string | null
          ownership_confidence?: string | null
          price?: number | null
          price_per_m2?: never
          property_type?: string | null
          raw_data?: NonNullable<Json>
          source?: string
          title?: string | null
          url?: string
        }
        Relationships: []
      }
      manual_premium_grants: {
        Row: {
          granted_at: string
          granted_by: string | null
          granted_by_email: string | null
          manual_premium_until: string | null
          note: string | null
          revoked_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          granted_at?: string
          granted_by?: string | null
          granted_by_email?: string | null
          manual_premium_until?: string | null
          note?: string | null
          revoked_at?: string | null
          user_id: string
        }
        Update: {
          granted_at?: string
          granted_by?: string | null
          granted_by_email?: string | null
          manual_premium_until?: string | null
          note?: string | null
          revoked_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      obce_population: {
        Row: {
          id: number
          is_ambiguous_in_kraj: boolean
          kraj: string
          name: string
          name_norm: string
          population: number
        }
        ComputedFields: never
        Insert: {
          id?: number
          is_ambiguous_in_kraj?: boolean
          kraj: string
          name: string
          name_norm: string
          population: number
        }
        Update: {
          id?: number
          is_ambiguous_in_kraj?: boolean
          kraj?: string
          name?: string
          name_norm?: string
          population?: number
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          email: string | null
          id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          id: string
        }
        Update: {
          created_at?: string
          email?: string | null
          id?: string
        }
        Relationships: []
      }
      saved_filters: {
        Row: {
          created_at: string
          filters: NonNullable<Json>
          id: string
          name: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          filters: NonNullable<Json>
          id?: string
          name: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          filters?: NonNullable<Json>
          id?: string
          name?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      saved_listings: {
        Row: {
          area_m2: number | null
          created_at: string
          id: string
          image_url: string | null
          listing_url: string
          locality: string | null
          name: string | null
          price: number | null
          source: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          area_m2?: number | null
          created_at?: string
          id?: string
          image_url?: string | null
          listing_url: string
          locality?: string | null
          name?: string | null
          price?: number | null
          source?: string | null
          user_id: string
        }
        Update: {
          area_m2?: number | null
          created_at?: string
          id?: string
          image_url?: string | null
          listing_url?: string
          locality?: string | null
          name?: string | null
          price?: number | null
          source?: string | null
          user_id?: string
        }
        Relationships: []
      }
      saved_searches: {
        Row: {
          created_at: string
          filters: NonNullable<Json>
          frequency: string
          id: string
          is_active: boolean
          last_notified_at: string | null
          min_yield: number | null
          name: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          filters: NonNullable<Json>
          frequency: string
          id?: string
          is_active?: boolean
          last_notified_at?: string | null
          min_yield?: number | null
          name: string
          user_id: string
        }
        Update: {
          created_at?: string
          filters?: NonNullable<Json>
          frequency?: string
          id?: string
          is_active?: boolean
          last_notified_at?: string | null
          min_yield?: number | null
          name?: string
          user_id?: string
        }
        Relationships: []
      }
      scan_results: {
        Row: {
          count: number
          created_at: string
          emailed: boolean
          id: string
          meta: Json | null
          results: NonNullable<Json>
          scheduled_scan_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          count: number
          created_at?: string
          emailed?: boolean
          id?: string
          meta?: Json | null
          results: NonNullable<Json>
          scheduled_scan_id: string
          user_id: string
        }
        Update: {
          count?: number
          created_at?: string
          emailed?: boolean
          id?: string
          meta?: Json | null
          results?: NonNullable<Json>
          scheduled_scan_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "scan_results_scheduled_scan_id_fkey"
            columns: ["scheduled_scan_id"]
            isOneToOne: false
            referencedRelation: "scheduled_scans"
            referencedColumns: ["id"]
          },
        ]
      }
      scheduled_scans: {
        Row: {
          created_at: string
          email: string
          enabled: boolean
          filters: NonNullable<Json>
          frequency_per_day: number
          id: string
          last_run_at: string | null
          max_per_email: number
          saved_filter_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          enabled?: boolean
          filters: NonNullable<Json>
          frequency_per_day?: number
          id?: string
          last_run_at?: string | null
          max_per_email?: number
          saved_filter_id?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          email?: string
          enabled?: boolean
          filters?: NonNullable<Json>
          frequency_per_day?: number
          id?: string
          last_run_at?: string | null
          max_per_email?: number
          saved_filter_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "scheduled_scans_saved_filter_id_fkey"
            columns: ["saved_filter_id"]
            isOneToOne: false
            referencedRelation: "saved_filters"
            referencedColumns: ["id"]
          },
        ]
      }
      scrape_runs: {
        Row: {
          deal_type: string | null
          duration_ms: number | null
          error_message: string | null
          finished_at: string | null
          id: string
          items_deactivated: number
          items_found: number
          items_new: number
          items_updated: number
          property_type: string | null
          source: string
          started_at: string
          status: string
        }
        ComputedFields: never
        Insert: {
          deal_type?: string | null
          duration_ms?: number | null
          error_message?: string | null
          finished_at?: string | null
          id?: string
          items_deactivated?: number
          items_found?: number
          items_new?: number
          items_updated?: number
          property_type?: string | null
          source: string
          started_at?: string
          status?: string
        }
        Update: {
          deal_type?: string | null
          duration_ms?: number | null
          error_message?: string | null
          finished_at?: string | null
          id?: string
          items_deactivated?: number
          items_found?: number
          items_new?: number
          items_updated?: number
          property_type?: string | null
          source?: string
          started_at?: string
          status?: string
        }
        Relationships: []
      }
      stripe_processed_events: {
        Row: {
          event_id: string
          processed_at: string
        }
        ComputedFields: never
        Insert: {
          event_id: string
          processed_at?: string
        }
        Update: {
          event_id?: string
          processed_at?: string
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          cancel_at_period_end: boolean
          created_at: string
          current_period_end: string | null
          id: string
          plan: string
          status: string
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cancel_at_period_end?: boolean
          created_at?: string
          current_period_end?: string | null
          id?: string
          plan?: string
          status?: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          cancel_at_period_end?: boolean
          created_at?: string
          current_period_end?: string | null
          id?: string
          plan?: string
          status?: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_investor_rules: {
        Row: {
          created_at: string
          excluded_localities: string[]
          max_price: number | null
          min_net_yield: number | null
          require_osobni: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          excluded_localities?: string[]
          max_price?: number | null
          min_net_yield?: number | null
          require_osobni?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          excluded_localities?: string[]
          max_price?: number | null
          min_net_yield?: number | null
          require_osobni?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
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
      acquire_billing_operation: { Args: { _user_id: string }; Returns: Json }
      apply_stripe_subscription: {
        Args: {
          _event_id: string
          _snapshot: Json
          _token: string
          _user_id: string
        }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_premium: { Args: { _user_id: string }; Returns: boolean }
      release_billing_operation: {
        Args: { _token: string; _user_id: string }
        Returns: undefined
      }
      reserve_ai_analysis: {
        Args: { _listing_id: string; _user_id: string }
        Returns: {
          allowed: boolean
          quota_limit: number
          reservation_id: string
          used: number
        }[]
      }
      save_billing_attempt: {
        Args: { _attempt: Json; _token: string; _user_id: string }
        Returns: undefined
      }
    }
    Enums: {
      app_role: "admin" | "user"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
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
    },
  },
} as const
