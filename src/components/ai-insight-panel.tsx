"use client";

import * as React from "react";
import { useMutation } from "@tanstack/react-query";
import { Sparkles, Loader2, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { AGENT_LABELS, type AgentInsight, type AgentKey } from "@/lib/types";
import { formatPct } from "@/lib/utils";
import { mockInsight } from "@/lib/ai/mock";
import { ASSETS } from "@/lib/data/seed-data";

// In the static GitHub Pages build there is no server, so insights are
// computed client-side in deterministic mock mode from the bundled dataset.
const STATIC = process.env.NEXT_PUBLIC_STATIC === "1";

const AGENTS: AgentKey[] = [
  "executive",
  "scientific",
  "clinical",
  "regulatory",
  "commercial",
  "bd",
  "cmc",
  "ip",
  "finance",
];

async function fetchInsight(agent: AgentKey, assetId: string): Promise<{
  insight: AgentInsight;
  aiConfigured: boolean;
}> {
  if (STATIC) {
    const asset = ASSETS.find((a) => a.id === assetId);
    if (!asset) throw new Error(`Asset not found: ${assetId}`);
    return { insight: mockInsight(agent, asset), aiConfigured: false };
  }
  const res = await fetch("/api/agents", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ agent, assetId }),
  });
  if (!res.ok) throw new Error((await res.json()).error ?? "Agent request failed");
  return res.json();
}

export function AiInsightPanel({ assetId }: { assetId: string }) {
  const [agent, setAgent] = React.useState<AgentKey>("executive");
  const mutation = useMutation({ mutationFn: () => fetchInsight(agent, assetId) });

  // Run the executive agent on first mount.
  React.useEffect(() => {
    mutation.mutate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const run = (a: AgentKey) => {
    setAgent(a);
    setTimeout(() => mutation.mutate(), 0);
  };

  const data = mutation.data;
  const insight = data?.insight;

  return (
    <Card className="border-primary/30">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" /> AI Agent Layer
          </CardTitle>
          {data && !data.aiConfigured && (
            <Badge variant="warn" className="gap-1">
              <AlertCircle className="h-3 w-3" /> Mock mode (no API key)
            </Badge>
          )}
        </div>
        <div className="flex flex-wrap gap-1.5 pt-2">
          {AGENTS.map((a) => (
            <button
              key={a}
              onClick={() => run(a)}
              className={`rounded-full border px-2.5 py-1 text-xs transition-colors ${
                agent === a
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border text-muted-foreground hover:bg-accent"
              }`}
            >
              {AGENT_LABELS[a]}
            </button>
          ))}
        </div>
      </CardHeader>
      <CardContent>
        {mutation.isPending && (
          <div className="flex items-center gap-2 py-8 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" /> Running {AGENT_LABELS[agent]}…
          </div>
        )}

        {mutation.isError && (
          <div className="flex items-center gap-2 py-8 text-sm text-destructive">
            <AlertCircle className="h-4 w-4" /> {(mutation.error as Error).message}
          </div>
        )}

        {insight && !mutation.isPending && (
          <div className="space-y-4">
            <div>
              <div className="text-sm font-semibold">{insight.headline}</div>
              <div className="mt-1 flex items-center gap-2">
                <span className="text-xs text-muted-foreground">Confidence</span>
                <Progress
                  value={insight.confidence * 100}
                  tone={insight.confidence >= 0.67 ? "good" : insight.confidence >= 0.34 ? "warn" : "bad"}
                  className="w-28"
                />
                <span className="text-xs font-medium">{formatPct(insight.confidence)}</span>
              </div>
            </div>

            <Field label="What changed?" value={insight.whatChanged} />
            <Field label="What matters?" value={insight.whatMatters} />
            <Field label="What should we do?" value={insight.whatToDo} />
            <Field label="Why?" value={insight.why} />

            {insight.unknowns.length > 0 && (
              <ListField label="Unknowns" items={insight.unknowns} />
            )}
            {insight.alternatives.length > 0 && (
              <ListField label="Alternative viewpoints" items={insight.alternatives} />
            )}

            {insight.citations.length > 0 && (
              <div>
                <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Source citations
                </div>
                <ul className="space-y-1">
                  {insight.citations.map((c, i) => (
                    <li key={i} className="text-xs">
                      {c.url ? (
                        <a
                          href={c.url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-primary hover:underline"
                        >
                          {c.label}
                        </a>
                      ) : (
                        <span>{c.label}</span>
                      )}{" "}
                      <span className="text-muted-foreground">— {c.source}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        {label}
      </div>
      <p className="text-sm">{value}</p>
    </div>
  );
}

function ListField({ label, items }: { label: string; items: string[] }) {
  return (
    <div>
      <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        {label}
      </div>
      <ul className="list-inside list-disc space-y-0.5 text-sm">
        {items.map((it, i) => (
          <li key={i}>{it}</li>
        ))}
      </ul>
    </div>
  );
}
