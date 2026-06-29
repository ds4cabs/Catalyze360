import { Search, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function TopBar({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-background/80 px-8 py-4 backdrop-blur">
      <div>
        <h1 className="text-lg font-semibold">{title}</h1>
        {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-3">
        <div className="hidden items-center gap-2 rounded-md border border-border bg-card px-3 py-1.5 text-sm text-muted-foreground md:flex">
          <Search className="h-4 w-4" />
          <span>Ask about any asset…</span>
        </div>
        <Badge variant="default" className="gap-1">
          <Sparkles className="h-3 w-3" /> AI Native
        </Badge>
      </div>
    </header>
  );
}
