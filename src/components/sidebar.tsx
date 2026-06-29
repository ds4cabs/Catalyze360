"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FlaskConical,
  GitBranch,
  Network,
  Sparkles,
  ShieldAlert,
  BookOpen,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/", label: "Executive Dashboard", icon: LayoutDashboard },
  { href: "/assets", label: "Assets", icon: FlaskConical },
  { href: "/decisions", label: "Decision Workspace", icon: GitBranch },
  { href: "/knowledge-graph", label: "Knowledge Graph", icon: Network },
  { href: "/agents", label: "AI Agents", icon: Sparkles },
];

const SECTIONS = [
  { href: "/assets?lens=Risks", label: "Risk Center", icon: ShieldAlert },
  { href: "/assets?lens=Evidence", label: "Evidence Library", icon: BookOpen },
];

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="flex h-screen w-64 flex-col border-r border-border bg-card">
      <div className="flex items-center gap-2 px-5 py-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold">
          C
        </div>
        <div>
          <div className="text-sm font-semibold leading-tight">Catalyze360</div>
          <div className="text-[11px] text-muted-foreground">Decision Intelligence</div>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-2">
        {NAV.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
              )}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}

        <div className="px-3 pb-1 pt-4 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          Libraries
        </div>
        {SECTIONS.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.label}
              href={item.href}
              className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-border px-5 py-4 text-[11px] text-muted-foreground">
        <div className="font-medium text-foreground">Pharma Operating System</div>
        MVP v0.1 · ds4cabs
      </div>
    </aside>
  );
}
