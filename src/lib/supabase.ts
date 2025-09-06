import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Types para o banco de dados
export type Database = {
  public: {
    Tables: {
      guests: {
        Row: {
          id: number
          name: string
          aliases: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: number
          name: string
          aliases?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: number
          name?: string
          aliases?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      companions: {
        Row: {
          id: number
          guest_id: number
          name: string
          principal: boolean
          confirmed: boolean | null
          drink: boolean | null
          eat_meat: boolean | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: number
          guest_id: number
          name: string
          principal?: boolean
          confirmed?: boolean | null
          drink?: boolean | null
          eat_meat?: boolean | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: number
          guest_id?: number
          name?: string
          principal?: boolean
          confirmed?: boolean | null
          drink?: boolean | null
          eat_meat?: boolean | null
          created_at?: string
          updated_at?: string
        }
      }
      gifts: {
        Row: {
          id: number
          guest_id: number
          type: string
          value: number | null
          item_number: number | null
          buy_location: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: number
          guest_id: number
          type: string
          value?: number | null
          item_number?: number | null
          buy_location?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: number
          guest_id?: number
          type?: string
          value?: number | null
          item_number?: number | null
          buy_location?: string | null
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
