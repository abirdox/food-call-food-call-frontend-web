export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      restaurants: {
        Row: {
          id: string
          name: string
          description: string | null
          address: string | null
          logo_url: string | null
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          description?: string | null
          address?: string | null
          logo_url?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          description?: string | null
          address?: string | null
          logo_url?: string | null
          created_at?: string
        }
      }
      categories: {
        Row: {
          id: string
          name: string
          description: string | null
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          description?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          description?: string | null
          created_at?: string
        }
      }
      food_items: {
        Row: {
          id: string
          name: string
          description: string | null
          price: number
          image_url: string | null
          restaurant_id: string
          category_id: string
          created_at: string
          is_available: boolean
        }
        Insert: {
          id?: string
          name: string
          description?: string | null
          price: number
          image_url?: string | null
          restaurant_id: string
          category_id: string
          created_at?: string
          is_available?: boolean
        }
        Update: {
          id?: string
          name?: string
          description?: string | null
          price?: number
          image_url?: string | null
          restaurant_id?: string
          category_id?: string
          created_at?: string
          is_available?: boolean
        }
      }
      orders: {
        Row: {
          id: string
          customer_name: string
          customer_email: string | null
          customer_phone: string
          customer_address: string
          total_amount: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          customer_name: string
          customer_email?: string | null
          customer_phone: string
          customer_address: string
          total_amount: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          customer_name?: string
          customer_email?: string | null
          customer_phone?: string
          customer_address?: string
          total_amount?: number
          created_at?: string
          updated_at?: string
        }
      }
      order_items: {
        Row: {
          id: string
          order_id: string
          food_item_id: string
          quantity: number
          price: number
          created_at: string
        }
        Insert: {
          id?: string
          order_id: string
          food_item_id: string
          quantity: number
          price: number
          created_at?: string
        }
        Update: {
          id?: string
          order_id?: string
          food_item_id?: string
          quantity?: number
          price?: number
          created_at?: string
        }
      }
      order_statuses: {
        Row: {
          id: string
          name: string
          description: string | null
          color: string | null
          sequence: number
        }
        Insert: {
          id?: string
          name: string
          description?: string | null
          color?: string | null
          sequence: number
        }
        Update: {
          id?: string
          name?: string
          description?: string | null
          color?: string | null
          sequence?: number
        }
      }
      order_tracking: {
        Row: {
          id: string
          order_id: string
          status_id: string
          updated_at: string
          updated_by: string | null
          notes: string | null
        }
        Insert: {
          id?: string
          order_id: string
          status_id: string
          updated_at?: string
          updated_by?: string | null
          notes?: string | null
        }
        Update: {
          id?: string
          order_id?: string
          status_id?: string
          updated_at?: string
          updated_by?: string | null
          notes?: string | null
        }
      }
      payments: {
        Row: {
          id: string
          order_id: string
          amount: number
          is_received: boolean
          payment_date: string | null
          payment_method: string | null
          notes: string | null
          created_at: string
        }
        Insert: {
          id?: string
          order_id: string
          amount: number
          is_received?: boolean
          payment_date?: string | null
          payment_method?: string | null
          notes?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          order_id?: string
          amount?: number
          is_received?: boolean
          payment_date?: string | null
          payment_method?: string | null
          notes?: string | null
          created_at?: string
        }
      }
      general_accounts: {
        Row: {
          id: string
          name: string
          type: string
          balance: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          type: string
          balance?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          type?: string
          balance?: number
          created_at?: string
          updated_at?: string
        }
      }
      accounting_transaction_entry_types: {
        Row: {
          id: string
          name: string
          code: string
          description: string | null
        }
        Insert: {
          id?: string
          name: string
          code: string
          description?: string | null
        }
        Update: {
          id?: string
          name?: string
          code?: string
          description?: string | null
        }
      }
      accounting_transaction_entries: {
        Row: {
          id: string
          entry_type_id: string
          debit_account_id: string | null
          credit_account_id: string | null
          amount: number
          order_id: string | null
          created_at: string
          notes: string | null
        }
        Insert: {
          id?: string
          entry_type_id: string
          debit_account_id?: string | null
          credit_account_id?: string | null
          amount: number
          order_id?: string | null
          created_at?: string
          notes?: string | null
        }
        Update: {
          id?: string
          entry_type_id?: string
          debit_account_id?: string | null
          credit_account_id?: string | null
          amount?: number
          order_id?: string | null
          created_at?: string
          notes?: string | null
        }
      }
    }
  }
}