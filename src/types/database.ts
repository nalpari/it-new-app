export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      news: {
        Row: {
          id: number;
          title: string;
          contents: string;
          created_at: string;
          updated_at: string;
          read_count: number;
          writer: string;
        };
        Insert: {
          id?: number;
          title: string;
          contents: string;
          created_at?: string;
          updated_at?: string;
          read_count?: number;
          writer: string;
        };
        Update: {
          id?: number;
          title?: string;
          contents?: string;
          created_at?: string;
          updated_at?: string;
          read_count?: number;
          writer?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
}

export type News = Database["public"]["Tables"]["news"]["Row"];
