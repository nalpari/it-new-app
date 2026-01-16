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
      };
    };
  };
}

export type News = Database["public"]["Tables"]["news"]["Row"];
