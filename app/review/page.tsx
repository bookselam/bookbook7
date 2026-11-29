import Link from "next/link";
import { approveArticleAction, returnArticleAction } from "@/app/actions/articles";
import { AdminShell } from "@/components/admin-shell";
import { formatDate, getArticles } from "@/lib/articles";
import { Check, Clock3, FileText, X } from "lucide-react";

export default async function ReviewPage({
  searchParams,
}: {
  searchParams: { approved?: string; rejected?: string; created?: string; error?: string };
}) {
  const articles = await getArticles({ withText: true });
  const pending = articles.filter((article) => article.status === "pending");

  return (
    <AdminShell>
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-emerald-400">
          Editorial workflow
        </p>
        <h1 className="mt-2 font-playfair text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Review queue
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          Read submitted stories and decide what is ready to publish.
        </p>
      </div>

      {searchParams.approved && <Notice tone="green">Article approved and moved to the collection.</Notice>}
      {searchParams.rejected && <Notice tone="amber">Article rejected and removed from the review queue.</Notice>}
      {searchParams.created && <Notice tone="green">Article submitted for review.</Notice>}
      {searchParams.error && <Notice tone="red">The review action could not be completed. Refresh and try again.</Notice>}

      <div className="mt-7 flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-900 px-5 py-4">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/10 text-amber-300">
          <Clock3 size={18} />
        </span>
        <div>
          <p className="text-sm font-semibold text-slate-100">{pending.length} awaiting review</p>
          <p className="mt-0.5 text-xs text-slate-400">Pending articles are visible only to administrators.</p>
        </div>
      </div>

      <section className="mt-6 space-y-4">
        {pending.length ? pending.map((article) => (
          <article key={article.id} className="rounded-2xl border border-slate-800 bg-slate-900 p-5 sm:p-7">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-amber-400/20 bg-amber-400/10 px-2.5 py-1 text-[11px] font-medium text-amber-200">
                    Pending review
                  </span>
                  <span className="text-xs text-slate-500">Submitted {formatDate(article.updated_at)}</span>
                </div>
                <h2 className="mt-4 font-playfair text-2xl font-semibold text-slate-100">{article.title}</h2>
                <p className="mt-2 text-sm text-slate-400">
                  {article.author}{article.profession ? ` · ${article.profession}` : ""}
                  {" · "}{article.language}{" · "}{article.region}
                </p>
              </div>
              {article.cover_image_url && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={article.cover_image_url} alt="" className="h-24 w-full rounded-xl border border-slate-800 object-cover sm:w-36" />
              )}
            </div>

            <div className="mt-5 rounded-xl border border-slate-800 bg-slate-950/60 p-4 sm:p-5">
              <p className="whitespace-pre-wrap text-sm leading-7 text-slate-300">
                {(article.text ?? "").slice(0, 1600)}
                {(article.text?.length ?? 0) > 1600 ? "…" : ""}
              </p>
              {(article.text?.length ?? 0) > 1600 && (
                <p className="mt-3 text-xs text-slate-500">Showing the first 1,600 characters.</p>
              )}
            </div>

            <div className="mt-5 flex flex-col gap-3 border-t border-slate-800 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="inline-flex items-center gap-2 text-xs text-slate-500">
                <FileText size={14} /> Added {formatDate(article.created_at)}
              </p>
              <div className="flex gap-2">
                <form action={returnArticleAction}>
                  <input type="hidden" name="articleId" value={article.id} />
                  <button className="inline-flex items-center gap-2 rounded-xl border border-rose-400/20 bg-rose-400/[0.06] px-4 py-2.5 text-sm font-semibold text-rose-200 transition hover:bg-rose-400/10">
                    <X size={15} /> Reject
                  </button>
                </form>
                <form action={approveArticleAction}>
                  <input type="hidden" name="articleId" value={article.id} />
                  <button className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400">
                    <Check size={15} /> Approve
                  </button>
                </form>
              </div>
            </div>
          </article>
        )) : (
          <div className="rounded-2xl border border-slate-800 bg-slate-900 px-6 py-16 text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-400">
              <Check size={22} />
            </span>
            <h2 className="mt-4 font-playfair text-xl font-semibold text-slate-100">You’re all caught up</h2>
            <p className="mt-2 text-sm text-slate-400">New submissions will appear here when they are ready for review.</p>
            <Link href="/articles" className="mt-5 inline-flex text-sm font-medium text-emerald-400 hover:text-emerald-300">
              Browse all articles
            </Link>
          </div>
        )}
      </section>
    </AdminShell>
  );
}

function Notice({ tone, children }: { tone: "green" | "amber" | "red"; children: React.ReactNode }) {
  const colors = {
    green: "border-emerald-500/20 bg-emerald-500/10 text-emerald-200",
    amber: "border-amber-400/20 bg-amber-400/10 text-amber-100",
    red: "border-rose-400/20 bg-rose-400/10 text-rose-100",
  };
  return <div className={`mt-5 rounded-xl border px-4 py-3 text-sm ${colors[tone]}`}>{children}</div>;
}
