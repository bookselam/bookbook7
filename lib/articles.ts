import { createSupabaseAdminClient } from "@/lib/supabase";

export type ArticleStatus = "draft" | "pending" | "approved" | "rejected";

export type Article = {
  id: string;
  title: string;
  author: string;
  profession: string | null;
  language: string;
  region: string;
  text?: string;
  status: ArticleStatus;
  cover_image_url: string | null;
  cover_image_path: string | null;
  created_at: string;
  updated_at: string;
};

export async function getArticles(options: { withText?: boolean } = {}): Promise<Article[]> {
  const supabase = createSupabaseAdminClient();
  if (!supabase) return [];

  const fields = [
    "id",
    "title",
    "author",
    "profession",
    "language",
    "region",
    options.withText ? "text" : null,
    "status",
    "cover_image_url",
    "cover_image_path",
    "created_at",
    "updated_at",
  ]
    .filter(Boolean)
    .join(",");
  const { data, error } = await supabase
    .from("articles")
    .select(fields)
    .order("created_at", { ascending: false });

  if (error || !data) return [];
  return data as Article[];
}

export function formatDate(value: string | null | undefined) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}
