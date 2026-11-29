import Link from "next/link";
import { ArrowLeft, FileText, Image as ImageIcon } from "lucide-react";
import { createArticleAction } from "@/app/actions/articles";
import { AdminShell } from "@/components/admin-shell";
import { ImageDropzone } from "@/components/image-dropzone";

const errorMessages: Record<string, string> = {
  validation: "Please complete the required fields. Text must be at least 20 characters.",
  image: "Choose a JPG, PNG, or WebP image smaller than 5 MB.",
  upload: "The cover image could not be uploaded. Check that the article-covers bucket exists.",
  save: "The article could not be saved. Check your Supabase table configuration.",
};

export default function NewArticlePage({
  searchParams,
}: {
  searchParams: { error?: string };
}) {
  const errorMessage = searchParams.error ? errorMessages[searchParams.error] : null;

  return (
    <AdminShell>
      <div className="mx-auto max-w-4xl">
        <Link href="/articles" className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 transition hover:text-emerald-300">
          <ArrowLeft size={14} /> Back to articles
        </Link>
        <div className="mt-5">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-emerald-400">
            Editorial workspace
          </p>
          <h1 className="mt-2 font-playfair text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Create an article
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Give a story its details, then save a draft or send it to review.
          </p>
        </div>

        {errorMessage && (
          <div className="mt-6 rounded-xl border border-rose-400/20 bg-rose-400/10 px-4 py-3 text-sm text-rose-200">
            {errorMessage}
          </div>
        )}

        <form action={createArticleAction} className="mt-8 space-y-6">
          <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5 sm:p-7">
            <div className="mb-6 flex items-center gap-3 border-b border-slate-800 pb-5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                <FileText size={17} />
              </span>
              <div>
                <h2 className="text-sm font-semibold text-slate-100">Story details</h2>
                <p className="mt-0.5 text-xs text-slate-500">The essentials readers will see first.</p>
              </div>
            </div>

            <div className="space-y-5">
              <div>
                <label htmlFor="title" className="field-label">Title <span className="text-emerald-400">*</span></label>
                <input id="title" name="title" required maxLength={200} className="input-field" placeholder="A clear, inviting title" />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="author" className="field-label">Author <span className="text-emerald-400">*</span></label>
                  <input id="author" name="author" required maxLength={160} className="input-field" placeholder="Author name" />
                </div>
                <div>
                  <label htmlFor="profession" className="field-label">Profession</label>
                  <input id="profession" name="profession" maxLength={120} className="input-field" placeholder="e.g. Writer, teacher, artist" />
                </div>
                <div>
                  <label htmlFor="language" className="field-label">Language <span className="text-emerald-400">*</span></label>
                  <input id="language" name="language" required maxLength={80} className="input-field" placeholder="e.g. English, Amharic" />
                </div>
                <div>
                  <label htmlFor="region" className="field-label">Region <span className="text-emerald-400">*</span></label>
                  <input id="region" name="region" required maxLength={120} className="input-field" placeholder="e.g. Addis Ababa, Ethiopia" />
                </div>
              </div>
              <div>
                <label htmlFor="text" className="field-label">Article text <span className="text-emerald-400">*</span></label>
                <textarea
                  id="text"
                  name="text"
                  required
                  minLength={20}
                  maxLength={50000}
                  rows={12}
                  className="input-field resize-y leading-7"
                  placeholder="Begin the story here..."
                />
                <p className="mt-2 text-right text-[11px] text-slate-500">Maximum 50,000 characters</p>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5 sm:p-7">
            <div className="mb-5 flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-800 text-emerald-400">
                <ImageIcon size={17} />
              </span>
              <div>
                <h2 className="text-sm font-semibold text-slate-100">Cover image</h2>
                <p className="mt-0.5 text-xs text-slate-500">Optional · stored in Supabase Storage.</p>
              </div>
            </div>
            <ImageDropzone />
          </section>

          <div className="flex flex-col-reverse gap-3 pb-8 sm:flex-row sm:justify-end">
            <button
              name="intent"
              value="draft"
              className="rounded-xl border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:bg-slate-800"
            >
              Save draft
            </button>
            <button
              name="intent"
              value="pending"
              className="rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              Submit for review
            </button>
          </div>
        </form>
      </div>
    </AdminShell>
  );
}
