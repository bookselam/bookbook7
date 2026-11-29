import "server-only";
import { createClient } from "@supabase/supabase-js";

export type ArticleStatus = "draft" | "pending" | "approved" | "rejected";

export type ArticleRow = {
  id: string;
  title: string;
  author: string;
  profession: string | null;
  language: string;
  region: string;
  text: string;
  status: ArticleStatus;
  cover_image_url: string | null;
  cover_image_path: string | null;
  created_at: string;
  updated_at: string;
};

type Database = {
  public: {
    Tables: {
      articles: {
        Row: ArticleRow;
        Insert: {
          id?: string;
          title: string;
          author: string;
          profession?: string | null;
          language: string;
          region: string;
          text: string;
          status?: ArticleStatus;
          cover_image_url?: string | null;
          cover_image_path?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<ArticleRow>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};

export function createSupabaseAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceRoleKey) return null;

  return createClient<Database>(url, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
      detectSessionInUrl: false,
    },
  });
}

export function isSupabaseConfigured() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.SUPABASE_SERVICE_ROLE_KEY,
  );
}
