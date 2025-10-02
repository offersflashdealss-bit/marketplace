export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export interface Database {
  public: {
    Tables: {
      brands: {
        Row: {
          id: string
          name: string
          description: string | null
          logo_url: string | null
          country: string | null
          founded_year: number | null
          slug: string
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          description?: string | null
          logo_url?: string | null
          country?: string | null
          founded_year?: number | null
          slug: string
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          description?: string | null
          logo_url?: string | null
          country?: string | null
          founded_year?: number | null
          slug?: string
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      categories: {
        Row: {
          id: string
          name: string
          description: string | null
          slug: string
          parent_id: string | null
          image_url: string | null
          sort_order: number
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          description?: string | null
          slug: string
          parent_id?: string | null
          image_url?: string | null
          sort_order?: number
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          description?: string | null
          slug?: string
          parent_id?: string | null
          image_url?: string | null
          sort_order?: number
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      products: {
        Row: {
          id: string
          name: string
          description: string
          price: number
          sale_price: number | null
          sku: string
          brand_id: string
          category_id: string
          slug: string
          images: Json
          specifications: Json
          stock_quantity: number
          is_active: boolean
          is_featured: boolean
          weight: number | null
          dimensions: Json | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          description: string
          price: number
          sale_price?: number | null
          sku: string
          brand_id: string
          category_id: string
          slug: string
          images?: Json
          specifications?: Json
          stock_quantity?: number
          is_active?: boolean
          is_featured?: boolean
          weight?: number | null
          dimensions?: Json | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          description?: string
          price?: number
          sale_price?: number | null
          sku?: string
          brand_id?: string
          category_id?: string
          slug?: string
          images?: Json
          specifications?: Json
          stock_quantity?: number
          is_active?: boolean
          is_featured?: boolean
          weight?: number | null
          dimensions?: Json | null
          created_at?: string
          updated_at?: string
        }
      }
      cart_items: {
        Row: {
          id: string
          session_id: string | null
          user_id: string | null
          product_id: string
          quantity: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          session_id?: string | null
          user_id?: string | null
          product_id: string
          quantity: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          session_id?: string | null
          user_id?: string | null
          product_id?: string
          quantity?: number
          created_at?: string
          updated_at?: string
        }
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
  }
}
