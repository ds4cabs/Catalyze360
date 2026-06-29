"use client";

import * as React from "react";
import {
  ExternalLink,
  TrendingUp,
  TrendingDown,
  Minus,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AiInsightPanel } from "@/components/ai-insight-panel";
import type {
  Asset,
  DecisionRecord,
  FunctionLens,
  RiskSeverity,
} from "@/lib/types";
import { FUNCTION_LENSES } from "@/lib/types";
import { formatDate, formatPct } from "@/lib/utils";

const SEVERITY_VARIANT: Record<RiskSeverity, "good" | "warn" | "bad"> = {
  Low: "good",
  Medium: "warn",
  High: "bad",
  Critical: "bad",
};

export function AssetViews({
  asset,
  decisions,
}: {
  asset: Asset;
  decisions: DecisionRecord[];
}) {
  const [lens, setLens] = React.useState<FunctionLens>("Overview");

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_380px]">
      <div className="space-y-4">
        {/* Lens tabs */}
        <div className="flex flex-wrap gap-1.5">
          {FUNCTION_LENSES.map((l) => (
            <button
              key={l}
              onClick={() => setLens(l)}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                lens === l
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border text-muted-foreground hover:bg-accent"
              }`}
            >
              {l}
            </button>
          ))}
        </div>

        <LensContent lens={lens} asset={asset} decisions={decisions} />
      </div>

      <div className="space-y-4">
        <AiInsightPanel assetId={asset.id} />
      </div>
    </div>
  );
}

function LensContent({
  lens,
  asset,
  decisions,
}: {
  lens: FunctionLens;
  asset: Asset;
  decisions: DecisionRecord[];
}) {
  // Structured lenses with narrative content.
  const narrative = asset.lenses.find((l) => l.lens === lens);

  if (lens === "Evidence") return <EvidenceView asset={asset} />;
  if (lens === "Risks") return <RisksView asset={asset} />;
  if (lens === "Competitors") return <CompetitorsView asset={asset} />;
  if (lens === "Patents") return <EvidenceView asset={asset} filter="Patent" empty="No patents linked yet." />;
  if (lens === "Publications")
    return <EvidenceView asset={asset} filter="Publication" empty="No publications linked yet." />;
  if (lens === "Timeline") return <TimelineView asset={asset} />;
  if (lens === "Decision History") return <DecisionHistoryView decisions={decisions} />;
  if (lens === "AI Summary") return <AiSummaryView asset={asset} />;

  if (!narrative) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>{lens}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            No {lens.toLowerCase()} narrative has been generated for this asset yet. The{" "}
            {lens} agent can synthesize one from linked evidence.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{narrative.lens}</CardTitle>
        <p className="text-sm font-medium text-foreground">{narrative.headline}</p>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm leading-relaxed text-muted-foreground">{narrative.body}</p>
        {narrative.metrics && narrative.metrics.length > 0 && (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {narrative.metrics.map((m) => (
              <div key={m.label} className="rounded-md border border-border p-3">
                <div className="flex items-center gap-1 text-lg font-semibold">
                  {m.value}
                  {m.trend === "up" && <TrendingUp className="h-4 w-4 text-emerald-500" />}
                  {m.trend === "down" && <TrendingDown className="h-4 w-4 text-red-500" />}
                  {m.trend === "flat" && <Minus className="h-4 w-4 text-muted-foreground" />}
                </div>
                <div className="text-xs text-muted-foreground">{m.label}</div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function EvidenceView({
  asset,
  filter,
  empty,
}: {
  asset: Asset;
  filter?: "Patent" | "Publication";
  empty?: string;
}) {
  const items = filter ? asset.evidence.filter((e) => e.sourceType === filter) : asset.evidence;
  if (items.length === 0) {
    return (
      <Card>
        <CardContent className="p-6 text-sm text-muted-foreground">
          {empty ?? "No evidence linked yet."}
        </CardContent>
      </Card>
    );
  }
  return (
    <div className="space-y-3">
      {items.map((e) => (
        <Card key={e.id}>
          <CardContent className="space-y-2 p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="font-medium">{e.title}</div>
              <Badge variant="secondary">{e.sourceType}</Badge>
            </div>
            <p className="text-sm text-muted-foreground">{e.summary}</p>
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>
                {e.source} · {formatDate(e.date)} · confidence {formatPct(e.confidence)}
              </span>
              {e.url && (
                <a
                  href={e.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 text-primary hover:underline"
                >
                  Source <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function RisksView({ asset }: { asset: Asset }) {
  if (asset.risks.length === 0) {
    return (
      <Card>
        <CardContent className="p-6 text-sm text-muted-foreground">No risks logged yet.</CardContent>
      </Card>
    );
  }
  return (
    <div className="space-y-3">
      {asset.risks.map((r) => (
        <Card key={r.id}>
          <CardContent className="space-y-2 p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="font-medium">{r.title}</div>
              <div className="flex gap-1.5">
                <Badge variant={SEVERITY_VARIANT[r.severity]}>{r.severity}</Badge>
                <Badge variant="secondary">{r.likelihood}</Badge>
              </div>
            </div>
            <div className="text-xs uppercase tracking-wide text-muted-foreground">{r.category}</div>
            <p className="text-sm text-muted-foreground">{r.description}</p>
            <p className="text-sm">
              <span className="font-medium">Mitigation: </span>
              <span className="text-muted-foreground">{r.mitigation}</span>
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function CompetitorsView({ asset }: { asset: Asset }) {
  if (asset.competitors.length === 0) {
    return (
      <Card>
        <CardContent className="p-6 text-sm text-muted-foreground">
          No competitors tracked yet.
        </CardContent>
      </Card>
    );
  }
  return (
    <Card>
      <CardContent className="p-0">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground">
              <th className="p-3">Company</th>
              <th className="p-3">Asset</th>
              <th className="p-3">Modality</th>
              <th className="p-3">Stage</th>
              <th className="p-3">Note</th>
            </tr>
          </thead>
          <tbody>
            {asset.competitors.map((c) => (
              <tr key={c.id} className="border-b border-border last:border-0">
                <td className="p-3 font-medium">{c.company}</td>
                <td className="p-3">{c.asset}</td>
                <td className="p-3">{c.modality}</td>
                <td className="p-3">
                  <Badge variant="secondary">{c.stage}</Badge>
                </td>
                <td className="p-3 text-muted-foreground">{c.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  );
}

function TimelineView({ asset }: { asset: Asset }) {
  if (asset.timeline.length === 0) {
    return (
      <Card>
        <CardContent className="p-6 text-sm text-muted-foreground">
          No timeline events yet.
        </CardContent>
      </Card>
    );
  }
  const sorted = [...asset.timeline].sort((a, b) => (a.date < b.date ? 1 : -1));
  return (
    <Card>
      <CardContent className="p-5">
        <ol className="relative space-y-5 border-l border-border pl-6">
          {sorted.map((t) => (
            <li key={t.id}>
              <span className="absolute -left-[7px] mt-1 h-3 w-3 rounded-full bg-primary" />
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">{t.title}</span>
                <Badge variant="secondary">{t.category}</Badge>
              </div>
              <div className="text-xs text-muted-foreground">{formatDate(t.date)}</div>
              <p className="mt-1 text-sm text-muted-foreground">{t.description}</p>
            </li>
          ))}
        </ol>
      </CardContent>
    </Card>
  );
}

function DecisionHistoryView({ decisions }: { decisions: DecisionRecord[] }) {
  if (decisions.length === 0) {
    return (
      <Card>
        <CardContent className="p-6 text-sm text-muted-foreground">
          No decisions recorded for this asset yet.
        </CardContent>
      </Card>
    );
  }
  return (
    <div className="space-y-3">
      {decisions.map((d) => (
        <Card key={d.id}>
          <CardContent className="space-y-2 p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="font-medium">{d.recommendation}</div>
              <Badge variant={d.status === "Decided" ? "good" : "warn"}>{d.status}</Badge>
            </div>
            <p className="text-sm text-muted-foreground">{d.question}</p>
            <div className="text-xs text-muted-foreground">
              Confidence {formatPct(d.confidence)}
              {d.decidedBy ? ` · ${d.decidedBy}` : ""}
              {d.decidedAt ? ` · ${formatDate(d.decidedAt)}` : ""}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function AiSummaryView({ asset }: { asset: Asset }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Summary</CardTitle>
        <p className="text-sm text-muted-foreground">
          Cross-functional synthesis. Use the Executive Agent in the panel for a live, cited read.
        </p>
      </CardHeader>
      <CardContent className="space-y-3 text-sm leading-relaxed text-muted-foreground">
        <p>{asset.lenses.find((l) => l.lens === "Overview")?.body}</p>
        <p>
          Decision score is <span className="font-medium text-foreground">{asset.decisionScore}/100</span>{" "}
          against a composite risk of{" "}
          <span className="font-medium text-foreground">{asset.riskScore}/100</span>, with{" "}
          {asset.evidence.length} linked evidence items and {asset.risks.length} tracked risks.
        </p>
      </CardContent>
    </Card>
  );
}
