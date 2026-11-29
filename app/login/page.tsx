import Link from "next/link";
import { KeyRound, Leaf, ShieldCheck } from "lucide-react";
import { signInAction } from "@/app/actions/auth";

const errorMessages: Record<string, string> = {
  auth: "Your session has expired. Sign in again to continue.",
  credentials: "That password is not correct. Please try again.",
  setup: "Admin authentication is not configured. Add ADMIN_PASSWORD first.",
};

export default function LoginPage({
  searchParams,
}: {
  searchParams: { error?: string };
}) {
  const errorMessage = searchParams.error ? errorMessages[searchParams.error] : null;

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-5 py-12">
      <div className="pointer-events-none absolute -left-36 top-0 h-[520px] w-[520px] rounded-full bg-emerald-500/[0.08] blur-[140px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-[440px] w-[440px] rounded-full bg-teal-500/[0.06] blur-[130px]" />

      <div className="relative w-full max-w-[440px]">
        <Link href="/login" className="mb-8 flex items-center justify-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-950/40">
            <Leaf size={22} strokeWidth={2.5} />
          </span>
          <span className="text-lg font-semibold tracking-wide text-white">
            peace<span className="text-emerald-400">book</span>
          </span>
        </Link>

        <section className="rounded-3xl border border-slate-700/80 bg-slate-900/80 p-7 shadow-2xl shadow-black/40 backdrop-blur-2xl sm:p-9">
          <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
            <KeyRound size={21} />
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
            Peace Book · Admin
          </p>
          <h1 className="mt-2 font-playfair text-3xl font-semibold tracking-tight text-white">
            Welcome back
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-400">
            Sign in to manage stories and the editorial review queue.
          </p>

          {errorMessage && (
            <div className="mt-6 rounded-xl border border-rose-400/20 bg-rose-400/10 px-4 py-3 text-sm text-rose-200">
              {errorMessage}
            </div>
          )}

          <form action={signInAction} className="mt-7 space-y-5">
            <div>
              <label htmlFor="password" className="field-label">Admin password</label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                autoFocus
                className="input-field"
                placeholder="Enter your admin password"
              />
            </div>
            <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 focus:outline-none focus:ring-4 focus:ring-emerald-500/20">
              Sign in <span aria-hidden>→</span>
            </button>
          </form>

          <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-slate-800 bg-slate-950/70 p-3.5 text-xs leading-5 text-slate-400">
            <ShieldCheck size={15} className="mt-0.5 shrink-0 text-emerald-400" />
            Admin access is protected with a signed, HTTP-only session cookie.
          </div>
        </section>
        <p className="mt-6 text-center text-xs text-slate-500">
          A calm place for writing that brings us closer.
        </p>
      </div>
    </main>
  );
}
