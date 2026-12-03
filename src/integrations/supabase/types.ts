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
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      // ------------------------------------------------------------------ //
      // feedback (migration 0000 – already exists)
      // ------------------------------------------------------------------ //
      feedback: {
        Row: {
          created_at: string
          email: string | null
          id: string
          message: string
          name: string | null
          rating: number
          topic: string
        }
        Insert: {
          created_at?: string
          email?: string | null
          id?: string
          message: string
          name?: string | null
          rating: number
          topic?: string
        }
        Update: {
          created_at?: string
          email?: string | null
          id?: string
          message?: string
          name?: string | null
          rating?: number
          topic?: string
        }
        Relationships: []
      }
      // ------------------------------------------------------------------ //
      // products (migration 0001)
      // ------------------------------------------------------------------ //
      products: {
        Row: {
          id: string
          product_slug: string
          product_name: string
          category_id: string
          aliases: string[]
          description: string | null
          summary: string | null
          material_type: string | null
          is_demo: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          product_slug: string
          product_name: string
          category_id: string
          aliases?: string[]
          description?: string | null
          summary?: string | null
          material_type?: string | null
          is_demo?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          product_slug?: string
          product_name?: string
          category_id?: string
          aliases?: string[]
          description?: string | null
          summary?: string | null
          material_type?: string | null
          is_demo?: boolean
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      // ------------------------------------------------------------------ //
      // bis_standards (migration 0001)
      // ------------------------------------------------------------------ //
      bis_standards: {
        Row: {
          id: string
          product_id: string
          standard_number: string
          standard_title: string
          scope: string | null
          description: string | null
          applicability: "Mandatory" | "Voluntary" | "Not specified" | null
          certification_scheme: string | null
          certification_note: string | null
          standard_status: string
          source_url: string
          last_verified_at: string | null
          verification_status: "unverified" | "pending" | "verified"
          is_demo: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          product_id: string
          standard_number: string
          standard_title: string
          scope?: string | null
          description?: string | null
          applicability?: "Mandatory" | "Voluntary" | "Not specified" | null
          certification_scheme?: string | null
          certification_note?: string | null
          standard_status?: string
          source_url?: string
          last_verified_at?: string | null
          verification_status?: "unverified" | "pending" | "verified"
          is_demo?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          product_id?: string
          standard_number?: string
          standard_title?: string
          scope?: string | null
          description?: string | null
          applicability?: "Mandatory" | "Voluntary" | "Not specified" | null
          certification_scheme?: string | null
          certification_note?: string | null
          standard_status?: string
          source_url?: string
          last_verified_at?: string | null
          verification_status?: "unverified" | "pending" | "verified"
          is_demo?: boolean
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "bis_standards_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          }
        ]
      }
      // ------------------------------------------------------------------ //
      // testing_requirements (migration 0001)
      // ------------------------------------------------------------------ //
      testing_requirements: {
        Row: {
          id: string
          standard_id: string
          test_name: string
          test_description: string | null
          test_parameters: string[]
          testing_method: string | null
          standard_ref: string | null
          source_url: string | null
          verification_status: "unverified" | "pending" | "verified"
          is_demo: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          standard_id: string
          test_name: string
          test_description?: string | null
          test_parameters?: string[]
          testing_method?: string | null
          standard_ref?: string | null
          source_url?: string | null
          verification_status?: "unverified" | "pending" | "verified"
          is_demo?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          standard_id?: string
          test_name?: string
          test_description?: string | null
          test_parameters?: string[]
          testing_method?: string | null
          standard_ref?: string | null
          source_url?: string | null
          verification_status?: "unverified" | "pending" | "verified"
          is_demo?: boolean
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "testing_requirements_standard_id_fkey"
            columns: ["standard_id"]
            isOneToOne: false
            referencedRelation: "bis_standards"
            referencedColumns: ["id"]
          }
        ]
      }
      // ------------------------------------------------------------------ //
      // certification_requirements (migration 0001)
      // ------------------------------------------------------------------ //
      certification_requirements: {
        Row: {
          id: string
          standard_id: string
          certification_scheme: string
          mandatory_status: "Mandatory" | "Voluntary" | "Not specified"
          application_process: string | null
          source_url: string | null
          is_demo: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          standard_id: string
          certification_scheme: string
          mandatory_status?: "Mandatory" | "Voluntary" | "Not specified"
          application_process?: string | null
          source_url?: string | null
          is_demo?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          standard_id?: string
          certification_scheme?: string
          mandatory_status?: "Mandatory" | "Voluntary" | "Not specified"
          application_process?: string | null
          source_url?: string | null
          is_demo?: boolean
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "certification_requirements_standard_id_fkey"
            columns: ["standard_id"]
            isOneToOne: false
            referencedRelation: "bis_standards"
            referencedColumns: ["id"]
          }
        ]
      }
      // ------------------------------------------------------------------ //
      // required_documents (migration 0001)
      // ------------------------------------------------------------------ //
      required_documents: {
        Row: {
          id: string
          certification_id: string
          document_category: string
          document_name: string
          document_description: string | null
          is_mandatory: boolean
          sort_order: number
          verification_status: "unverified" | "pending" | "verified"
          is_demo: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          certification_id: string
          document_category: string
          document_name: string
          document_description?: string | null
          is_mandatory?: boolean
          sort_order?: number
          verification_status?: "unverified" | "pending" | "verified"
          is_demo?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          certification_id?: string
          document_category?: string
          document_name?: string
          document_description?: string | null
          is_mandatory?: boolean
          sort_order?: number
          verification_status?: "unverified" | "pending" | "verified"
          is_demo?: boolean
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "required_documents_certification_id_fkey"
            columns: ["certification_id"]
            isOneToOne: false
            referencedRelation: "certification_requirements"
            referencedColumns: ["id"]
          }
        ]
      }
      // ------------------------------------------------------------------ //
      // laboratories (migration 0001)
      // ------------------------------------------------------------------ //
      laboratories: {
        Row: {
          id: string
          laboratory_name: string
          city: string | null
          state: string | null
          address: string | null
          contact_information: string | null
          testing_capabilities: string[]
          source_url: string
          recognition_status: string
          verification_status: "unverified" | "pending" | "verified"
          is_demo: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          laboratory_name: string
          city?: string | null
          state?: string | null
          address?: string | null
          contact_information?: string | null
          testing_capabilities?: string[]
          source_url?: string
          recognition_status?: string
          verification_status?: "unverified" | "pending" | "verified"
          is_demo?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          laboratory_name?: string
          city?: string | null
          state?: string | null
          address?: string | null
          contact_information?: string | null
          testing_capabilities?: string[]
          source_url?: string
          recognition_status?: string
          verification_status?: "unverified" | "pending" | "verified"
          is_demo?: boolean
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      // ------------------------------------------------------------------ //
      // laboratory_categories (migration 0001)
      // ------------------------------------------------------------------ //
      laboratory_categories: {
        Row: {
          laboratory_id: string
          category_id: string
        }
        Insert: {
          laboratory_id: string
          category_id: string
        }
        Update: {
          laboratory_id?: string
          category_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "laboratory_categories_laboratory_id_fkey"
            columns: ["laboratory_id"]
            isOneToOne: false
            referencedRelation: "laboratories"
            referencedColumns: ["id"]
          }
        ]
      }
      // ------------------------------------------------------------------ //
      // standard_laboratories (migration 0004)
      // ------------------------------------------------------------------ //
      standard_laboratories: {
        Row: {
          standard_id: string
          laboratory_id: string
        }
        Insert: {
          standard_id: string
          laboratory_id: string
        }
        Update: {
          standard_id?: string
          laboratory_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "standard_laboratories_standard_id_fkey"
            columns: ["standard_id"]
            isOneToOne: false
            referencedRelation: "bis_standards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "standard_laboratories_laboratory_id_fkey"
            columns: ["laboratory_id"]
            isOneToOne: false
            referencedRelation: "laboratories"
            referencedColumns: ["id"]
          }
        ]
      }
      // ------------------------------------------------------------------ //
      // bookmarks (migration 0001)
      // ------------------------------------------------------------------ //
      bookmarks: {
        Row: {
          id: string
          user_id: string
          standard_id: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          standard_id: string
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          standard_id?: string
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "bookmarks_standard_id_fkey"
            columns: ["standard_id"]
            isOneToOne: false
            referencedRelation: "bis_standards"
            referencedColumns: ["id"]
          }
        ]
      }
      // ------------------------------------------------------------------ //
      // search_history (migration 0001)
      // ------------------------------------------------------------------ //
      search_history: {
        Row: {
          id: string
          user_id: string
          search_query: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          search_query: string
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          search_query?: string
          created_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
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
    Enums: {},
  },
} as const
