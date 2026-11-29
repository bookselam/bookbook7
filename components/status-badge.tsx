import { Check, Clock3, FileEdit, X } from "lucide-react";
import type { ArticleStatus } from "@/lib/articles";

const styles: Record<ArticleStatus, string> = {
  approved: "border-emerald-500/20 bg-emerald-500/10 text-emerald-300",
  pending: "border-amber-400/20 bg-amber-400/10 text-amber-200",
  rejected: "border-rose-400/20 bg-rose-400/10 text-rose-200",
  draft: "border-slate-700 bg-slate-800 text-slate-300",
};

const labels: Record<ArticleStatus, string> = {
  approved: "Approved",
  pending: "Pending",
  rejected: "Rejected",
  draft: "Draft",
};

export function StatusBadge({ status }: { status: ArticleStatus }) {
  const Icon =
    status === "approved"
      ? Check
      : status === "pending"
        ? Clock3
        : status === "rejected"
          ? X
          : FileEdit;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${styles[status]}`}
    >
      <Icon size={12} strokeWidth={2.2} />
      {labels[status]}
    </span>
  );
}
