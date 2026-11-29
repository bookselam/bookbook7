import {
  createSupabaseAdminClient,
  type ArticleRow,
  type ArticleStatus,
} from "@/lib/supabase";

export type { ArticleStatus } from "@/lib/supabase";
export type Article = Omit<ArticleRow, "text"> & { text?: string };

export async function getArticles(options: { withText?: boolean } = {}): Promise<Article[]> {
  const supabase = createSupabaseAdminClient();
  if (!supabase) return [];

  if (options.withText) {
    const { data, error } = await supabase
      .from("articles")
      .select(
        "id,title,author,profession,language,region,text,status,cover_image_url,cover_image_path,created_at,updated_at",
      )
      .order("created_at", { ascending: false });

    if (error || !data) return [];
    return data;
  }

  const { data, error } = await supabase
    .from("articles")
    .select(
      "id,title,author,profession,language,region,status,cover_image_url,cover_image_path,created_at,updated_at",
    )
    .order("created_at", { ascending: false });

  if (error || !data) return [];
  return data;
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
