import Link from "next/link";
import { FileText, Plus, Search, SlidersHorizontal } from "lucide-react";
import { AdminShell } from "@/components/admin-shell";
import { StatusBadge } from "@/components/status-badge";
import { formatDate, getArticles, type ArticleStatus } from "@/lib/articles";

const validStatuses: ArticleStatus[] = ["draft", "pending", "approved", "rejected"];

export default async function ArticlesPage({
  searchParams,
}: {
  searchParams: { q?: string; status?: string; language?: string; created?: string };
}) {
  const articles = await getArticles();
  const query = (searchParams.q ?? "").trim().toLowerCase();
  const status = validStatuses.includes(searchParams.status as ArticleStatus)
    ? (searchParams.status as ArticleStatus)
    : "";
  const language = searchParams.language ?? "";
  const languages = Array.from(new Set(articles.map((article) => article.language).filter(Boolean))).sort();
  const filtered = articles.filter((article) => {
    const matchesQuery =
      !query ||
      article.title.toLowerCase().includes(query) ||
      article.author.toLowerCase().includes(query);
    return (
      matchesQuery &&
      (!status || article.status === status) &&
      (!language || article.language === language)
    );
  });

  return (
    <AdminShell>
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-emerald-400">
            Editorial library
          </p>
          <h1 className="mt-2 font-playfair text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Articles
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Find and manage every story in the Peace Book collection.
          </p>
        </div>
        <Link
          href="/articles/new"
          className="inline-flex w-fit items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
        >
          <Plus size={16} /> Add new
        </Link>
      </div>

      {searchParams.created && (
        <div className="mt-6 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
          Article saved as a draft.
        </div>
      )}

      <section className="mt-8 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
        <form method="get" className="flex flex-col gap-3 border-b border-slate-800 p-4 sm:flex-row sm:items-center">
          <label className="relative min-w-0 flex-1">
            <span className="sr-only">Search articles</span>
            <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              name="q"
              defaultValue={searchParams.q}
              placeholder="Search by title or author"
              className="input-field pl-10"
            />
          </label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <label className="relative">
              <span className="sr-only">Filter by status</span>
              <SlidersHorizontal size={14} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
              <select name="status" defaultValue={status} className="input-field min-w-[150px] appearance-none pl-9 pr-8">
                <option value="">All statuses</option>
                <option value="draft">Draft</option>
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </select>
            </label>
            <label>
              <span className="sr-only">Filter by language</span>
              <select name="language" defaultValue={language} className="input-field min-w-[150px]">
                <option value="">All languages</option>
                {languages.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </label>
            <button className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-sm font-medium text-slate-200 transition hover:bg-slate-700">
              Apply
            </button>
          </div>
        </form>

        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3.5 text-xs text-slate-400">
          <span>{filtered.length} {filtered.length === 1 ? "article" : "articles"}</span>
          <span className="hidden sm:inline">Sorted by newest first</span>
        </div>

        {filtered.length ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left">
              <thead className="bg-slate-950/50">
                <tr className="text-[11px] font-medium uppercase tracking-[0.12em] text-slate-500">
                  <th className="px-5 py-3.5">Title</th>
                  <th className="px-5 py-3.5">Author</th>
                  <th className="px-5 py-3.5">Language</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5">Added</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {filtered.map((article) => (
                  <tr key={article.id} className="transition hover:bg-slate-800/40">
                    <td className="max-w-[300px] px-5 py-4">
                      <p className="truncate text-sm font-medium text-slate-100">{article.title}</p>
                      <p className="mt-1 truncate text-xs text-slate-500">{article.region || "Region not set"}</p>
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-300">{article.author || "—"}</td>
                    <td className="px-5 py-4 text-sm text-slate-400">{article.language || "—"}</td>
                    <td className="px-5 py-4"><StatusBadge status={article.status} /></td>
                    <td className="px-5 py-4 text-xs text-slate-500">{formatDate(article.created_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="px-6 py-14 text-center">
            <FileText className="mx-auto text-slate-600" size={25} />
            <p className="mt-3 text-sm font-medium text-slate-300">No matching articles</p>
            <p className="mt-1 text-xs text-slate-500">Try clearing a filter or add a new article.</p>
          </div>
        )}
      </section>
    </AdminShell>
  );
}
