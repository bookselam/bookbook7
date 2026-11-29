import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Clock3,
  FileText,
  Plus,
  XCircle,
} from "lucide-react";
import { AdminShell } from "@/components/admin-shell";
import { StatusBadge } from "@/components/status-badge";
import { formatDate, type Article, type ArticleStatus } from "@/lib/articles";
import { createSupabaseAdminClient, isSupabaseConfigured } from "@/lib/supabase";

async function getDashboardData() {
  const supabase = createSupabaseAdminClient();
  if (!supabase) {
    return { total: 0, pending: 0, approved: 0, rejected: 0, recent: [] as Article[] };
  }

  // Capture the narrowed client before closing over it in the count helper.
  const db = supabase;

  async function count(status?: ArticleStatus) {
    const query = db.from("articles").select("id", { count: "exact", head: true });
    const result = status ? await query.eq("status", status) : await query;
    return result.error ? 0 : result.count ?? 0;
  }

  const [total, pending, approved, rejected, recentResult] = await Promise.all([
    count(),
    count("pending"),
    count("approved"),
    count("rejected"),
    db
      .from("articles")
      .select(
        "id,title,author,profession,language,region,status,cover_image_url,cover_image_path,created_at,updated_at",
      )
      .order("created_at", { ascending: false })
      .limit(5),
  ]);

  return {
    total,
    pending,
    approved,
    rejected,
    recent: recentResult.data ?? [],
  };
}

const cards = [
  { key: "total", label: "Total articles", icon: BookOpen, color: "text-slate-300", iconBg: "bg-slate-800" },
  { key: "pending", label: "Pending review", icon: Clock3, color: "text-amber-300", iconBg: "bg-amber-400/10" },
  { key: "approved", label: "Approved", icon: CheckCircle2, color: "text-emerald-300", iconBg: "bg-emerald-500/10" },
  { key: "rejected", label: "Rejected", icon: XCircle, color: "text-rose-300", iconBg: "bg-rose-400/10" },
] as const;

export default async function DashboardPage() {
  const data = await getDashboardData();
  const configured = isSupabaseConfigured();

  return (
    <AdminShell>
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-emerald-400">
            Peace Book · Overview
          </p>
          <h1 className="mt-2 font-playfair text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Good to see you.
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            A clear view of the stories taking shape in your journal.
          </p>
        </div>
        <Link
          href="/articles/new"
          className="inline-flex w-fit items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
        >
          <Plus size={16} /> Add new article
        </Link>
      </div>

      {!configured && (
        <div className="mt-7 rounded-xl border border-amber-400/20 bg-amber-400/10 px-4 py-3 text-sm text-amber-100">
          Supabase is not configured. Add the environment variables to load live article data.
        </div>
      )}

      <section className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(({ key, label, icon: Icon, color, iconBg }) => (
          <div key={key} className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">{label}</p>
              <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${iconBg} ${color}`}>
                <Icon size={17} />
              </span>
            </div>
            <p className="mt-5 text-3xl font-semibold tracking-tight text-slate-100">
              {data[key].toLocaleString()}
            </p>
            <p className="mt-1 text-xs text-slate-500">Across your editorial workspace</p>
          </div>
        ))}
      </section>

      <section className="mt-8 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
        <div className="flex flex-col gap-3 border-b border-slate-800 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <h2 className="font-playfair text-xl font-semibold text-slate-100">Recent articles</h2>
            <p className="mt-1 text-xs text-slate-400">The latest writing added to Peace Book.</p>
          </div>
          <Link href="/articles" className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:text-emerald-300">
            View all articles <ArrowUpRight size={14} />
          </Link>
        </div>

        {data.recent.length ? (
          <div className="divide-y divide-slate-800">
            {data.recent.map((article) => (
              <div key={article.id} className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:px-6">
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-800 text-slate-400">
                    <FileText size={16} />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-slate-100">{article.title}</p>
                    <p className="mt-1 truncate text-xs text-slate-500">
                      {article.author || "Unknown author"} · {article.language || "Language not set"}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <StatusBadge status={article.status} />
                  <span className="w-24 text-right text-xs text-slate-500">{formatDate(article.created_at)}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="px-6 py-14 text-center">
            <FileText className="mx-auto text-slate-600" size={25} />
            <p className="mt-3 text-sm font-medium text-slate-300">No articles yet</p>
            <p className="mt-1 text-xs text-slate-500">Create a first story to start your editorial workspace.</p>
            <Link href="/articles/new" className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:text-emerald-300">
              Create an article <ArrowUpRight size={13} />
            </Link>
          </div>
        )}
      </section>
    </AdminShell>
  );
}
