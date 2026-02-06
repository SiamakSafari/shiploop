/**
 * v1 Database Types — 4-table schema
 *
 * This represents the simplified v1 schema from migration-v1.sql.
 * The old database.types.ts is kept for backward compatibility with
 * existing components. When we migrate Supabase to v1, replace
 * database.types.ts with this file.
 */

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type DatabaseV1 = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          username: string
          display_name: string | null
          avatar_url: string | null
          bio: string | null
          twitter_handle: string | null
          github_handle: string | null
          website_url: string | null
          plan: "free" | "pro"
          streak_current: number
          streak_last_date: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          username: string
          display_name?: string | null
          avatar_url?: string | null
          bio?: string | null
          twitter_handle?: string | null
          github_handle?: string | null
          website_url?: string | null
          plan?: "free" | "pro"
          streak_current?: number
          streak_last_date?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          username?: string
          display_name?: string | null
          avatar_url?: string | null
          bio?: string | null
          twitter_handle?: string | null
          github_handle?: string | null
          website_url?: string | null
          plan?: "free" | "pro"
          streak_current?: number
          streak_last_date?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      projects: {
        Row: {
          id: string
          user_id: string
          name: string
          description: string | null
          url: string | null
          repo_url: string | null
          status: "idea" | "building" | "launched" | "growing" | "dead"
          is_public: boolean
          launched_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          description?: string | null
          url?: string | null
          repo_url?: string | null
          status?: "idea" | "building" | "launched" | "growing" | "dead"
          is_public?: boolean
          launched_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          description?: string | null
          url?: string | null
          repo_url?: string | null
          status?: "idea" | "building" | "launched" | "growing" | "dead"
          is_public?: boolean
          launched_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "projects_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          }
        ]
      }
      ship_logs: {
        Row: {
          id: string
          project_id: string
          user_id: string
          content: string
          image_url: string | null
          created_at: string
        }
        Insert: {
          id?: string
          project_id: string
          user_id: string
          content: string
          image_url?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          project_id?: string
          user_id?: string
          content?: string
          image_url?: string | null
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ship_logs_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ship_logs_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          }
        ]
      }
      checklist_items: {
        Row: {
          id: string
          project_id: string
          label: string
          is_completed: boolean
          sort_order: number
          is_default: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          project_id: string
          label: string
          is_completed?: boolean
          sort_order?: number
          is_default?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          project_id?: string
          label?: string
          is_completed?: boolean
          sort_order?: number
          is_default?: boolean
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "checklist_items_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          }
        ]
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

// Helper types for v1 schema
export type V1Tables<T extends keyof DatabaseV1["public"]["Tables"]> = DatabaseV1["public"]["Tables"][T]["Row"]
export type V1InsertTables<T extends keyof DatabaseV1["public"]["Tables"]> = DatabaseV1["public"]["Tables"][T]["Insert"]
export type V1UpdateTables<T extends keyof DatabaseV1["public"]["Tables"]> = DatabaseV1["public"]["Tables"][T]["Update"]

// v1 convenience types
export type V1ProfileRow = V1Tables<"profiles">
export type V1ProjectRow = V1Tables<"projects">
export type V1ShipLogRow = V1Tables<"ship_logs">
export type V1ChecklistItemRow = V1Tables<"checklist_items">
