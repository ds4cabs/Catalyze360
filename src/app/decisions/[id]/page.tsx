import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronLeft, CheckCircle2, HelpCircle, GitFork, ArrowRight } from "lucide-react";
import { TopBar } from "@/components/top-bar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { getDecision, getDecisions, getAsset } from "@/lib/data/repository";
import { formatDate, formatPct } from "@/lib/utils";

export function generateStaticParams() {
  return getDecisions().map((d) => ({ id: d.id }));
}

export default function DecisionDetailPage({ params }: { params: { id: string } }) {
  const decision = getDecision(params.id);
  if (!decision) notFound();
  const asset = getAsset(decision.assetId);
  const evidence = asset?.evidence.filter((e) => decision.evidenceIds.includes(e.id)) ?? [];

  return (
    <>
      <TopBar title="Decision Workspace" subtitle={asset?.name} />
      <div className="px-8 py-6">
        <Link
          href="/decisions"
          className="mb-4 flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <ChevronLeft className="h-4 w-4" /> Back to decisions
        </Link>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Question
                </div>
                <CardTitle className="text-xl">{decision.question}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-lg border border-primary/30 bg-primary/5 p-4">
                  <div className="text-xs font-semibold uppercase tracking-wide text-primary">
                    Recommendation
                  </div>
                  <div className="mt-1 text-lg font-semibold">{decision.recommendation}</div>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">Confidence</span>
                    <Progress
                      value={decision.confidence * 100}
                      tone={decision.confidence >= 0.67 ? "good" : "warn"}
                      className="w-40"
                    />
                    <span className="text-xs font-medium">{formatPct(decision.confidence)}</span>
                  </div>
                </div>

                <div>
                  <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Reasoning
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {decision.reasoning}
                  </p>
                </div>

                <div>
                  <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    <ArrowRight className="h-3.5 w-3.5" /> Next Actions
                  </div>
                  <ol className="space-y-1.5">
                    {decision.nextActions.map((a, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-primary/10 text-[11px] font-medium text-primary">
                          {i + 1}
                        </span>
                        {a}
                      </li>
                    ))}
                  </ol>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-sm">
                    <HelpCircle className="h-4 w-4 text-amber-500" /> Unknowns
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground">
                    {decision.unknowns.map((u, i) => (
                      <li key={i}>{u}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-sm">
                    <GitFork className="h-4 w-4 text-primary" /> Alternatives
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground">
                    {decision.alternatives.map((a, i) => (
                      <li key={i}>{a}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">State</span>
                  <Badge variant={decision.status === "Decided" ? "good" : "warn"}>
                    {decision.status}
                  </Badge>
                </div>
                {decision.decidedBy && (
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Decided by</span>
                    <span className="font-medium">{decision.decidedBy}</span>
                  </div>
                )}
                {decision.decidedAt && (
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Date</span>
                    <span className="font-medium">{formatDate(decision.decidedAt)}</span>
                  </div>
                )}
                {asset && (
                  <Link
                    href={`/assets/${asset.id}`}
                    className="flex items-center gap-1 pt-1 text-primary hover:underline"
                  >
                    Open asset workspace <ArrowRight className="h-4 w-4" />
                  </Link>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" /> Supporting Evidence
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {evidence.length === 0 && (
                  <p className="text-sm text-muted-foreground">No evidence linked.</p>
                )}
                {evidence.map((e) => (
                  <div key={e.id} className="rounded-md border border-border p-2.5">
                    <div className="text-sm font-medium">{e.title}</div>
                    <div className="text-xs text-muted-foreground">
                      {e.source} · confidence {formatPct(e.confidence)}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}
