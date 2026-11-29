import Link from "next/link";
import {
  ArrowUpRight,
  BookOpenText,
  Leaf,
  LogOut,
  Plus,
  ShieldCheck,
} from "lucide-react";
import { signOutAction } from "@/app/actions/auth";
import { AdminNavigation } from "@/components/admin-navigation";

export function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[252px] flex-col border-r border-slate-800 bg-slate-950 lg:flex">
        <Link href="/" className="flex items-center gap-3 px-6 py-7">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500 text-slate-950">
            <Leaf size={21} strokeWidth={2.5} />
          </span>
          <span>
            <span className="block text-sm font-semibold tracking-wide text-white">
              peace<span className="text-emerald-400">book</span>
            </span>
            <span className="mt-0.5 block text-[10px] uppercase tracking-[0.2em] text-slate-500">
              Editorial studio
            </span>
          </span>
        </Link>

        <div className="px-4 pt-5">
          <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
            Workspace
          </p>
          <AdminNavigation />
        </div>

        <div className="mt-auto p-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
            <span className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
              <BookOpenText size={16} />
            </span>
            <p className="font-serif text-sm text-slate-100">Stories with intention.</p>
            <p className="mt-1.5 text-xs leading-5 text-slate-400">
              A quiet space to shape and share thoughtful writing.
            </p>
            <Link
              href="/articles/new"
              className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-emerald-400 hover:text-emerald-300"
            >
              Write an article <ArrowUpRight size={13} />
            </Link>
          </div>
          <form action={signOutAction} className="mt-4 border-t border-slate-800 pt-4">
            <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm text-slate-400 transition hover:bg-slate-900 hover:text-white">
              <LogOut size={16} /> Sign out
            </button>
          </form>
          <div className="mt-3 flex items-center gap-2 px-3 text-[10px] text-slate-500">
            <ShieldCheck size={12} className="text-emerald-500" /> Peace Book · Admin
          </div>
        </div>
      </aside>

      <div className="lg:pl-[252px]">
        <header className="sticky top-0 z-20 flex h-[68px] items-center justify-between border-b border-slate-800 bg-slate-950/90 px-5 backdrop-blur-xl sm:px-8">
          <Link href="/" className="flex items-center gap-2.5 lg:hidden">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500 text-slate-950">
              <Leaf size={17} />
            </span>
            <span className="text-sm font-semibold text-white">
              peace<span className="text-emerald-400">book</span>
            </span>
          </Link>
          <div className="hidden items-center gap-2 text-xs text-slate-400 lg:flex">
            <BookOpenText size={14} className="text-emerald-400" />
            Peace Book <span className="text-slate-600">/</span> Admin workspace
          </div>
          <div className="ml-auto flex items-center gap-3">
            <span className="hidden items-center rounded-full border border-slate-800 bg-slate-900 px-3 py-1.5 text-[11px] font-medium text-slate-300 sm:inline-flex">
              <span className="mr-2 h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Editorial team
            </span>
            <Link
              href="/articles/new"
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-2 text-xs font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              <Plus size={14} /> <span className="hidden sm:inline">Add new</span>
              <span className="sm:hidden">New</span>
            </Link>
          </div>
        </header>
        <div className="border-b border-slate-800 bg-slate-950 px-5 py-2.5 lg:hidden sm:px-8">
          <AdminNavigation compact />
        </div>
        <main className="mx-auto w-full max-w-[1440px] px-5 py-8 sm:px-8 sm:py-10">
          {children}
        </main>
      </div>
    </div>
  );
}
