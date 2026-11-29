"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, LayoutDashboard, Timer } from "lucide-react";

const navigation = [
  { href: "/", label: "Overview", icon: LayoutDashboard },
  { href: "/articles", label: "Articles", icon: FileText },
  { href: "/review", label: "Review queue", icon: Timer },
];

export function AdminNavigation({ compact = false }: { compact?: boolean }) {
  const pathname = usePathname();
  return (
    <nav className={compact ? "flex gap-1 overflow-x-auto" : "space-y-1"}>
      {navigation.map(({ href, label, icon: Icon }) => {
        const active =
          href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
        return (
          <Link
            key={href}
            href={href}
            className={`group flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
              compact ? "text-xs" : ""
            } ${
              active
                ? "bg-emerald-500/10 font-medium text-emerald-300"
                : "text-slate-400 hover:bg-slate-900 hover:text-white"
            }`}
          >
            <Icon
              size={17}
              className={active ? "text-emerald-400" : "text-slate-500 group-hover:text-slate-300"}
            />
            {label}
            {label === "Review queue" && (
              <span className="ml-auto rounded-md bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-300">
                QUEUE
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
