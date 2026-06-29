import Link from "next/link";
import { TrendingUp, ShieldAlert, GitBranch, Layers, ArrowRight } from "lucide-react";
import { TopBar } from "@/components/top-bar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AssetCard } from "@/components/asset-card";
import { PortfolioChart } from "@/components/portfolio-chart";
import { getAssets, getDecisions, getPortfolioStats } from "@/lib/data/repository";

export default function DashboardPage() {
  const assets = getAssets();
  const stats = getPortfolioStats();
  const decisions = getDecisions();
  const openDecisions = decisions.filter((d) => d.status !== "Decided");

  const chartData = assets.map((a) => ({
    name: a.name,
    decisionScore: a.decisionScore,
    riskScore: a.riskScore,
    npvUsdM: a.npvUsdM ?? 0,
  }));

  const kpis = [
    { label: "Assets Tracked", value: String(stats.assetCount), icon: Layers, hint: `${stats.activeCount} active` },
    { label: "Avg Decision Score", value: `${stats.avgDecisionScore}/100`, icon: TrendingUp, hint: "portfolio composite" },
    { label: "Avg Composite Risk", value: `${stats.avgRiskScore}/100`, icon: ShieldAlert, hint: "lower is better" },
    { label: "Open Decisions", value: String(stats.openDecisions), icon: GitBranch, hint: "awaiting call" },
  ];

  return (
    <>
      <TopBar
        title="Executive Dashboard"
        subtitle="What changed, what matters, and what to do next — across the portfolio."
      />
      <div className="space-y-6 px-8 py-6">
        {/* KPIs */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {kpis.map((k) => {
            const Icon = k.icon;
            return (
              <Card key={k.label}>
                <CardContent className="flex items-center gap-4 p-5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-2xl font-semibold">{k.value}</div>
                    <div className="text-xs text-muted-foreground">{k.label}</div>
                    <div className="text-[11px] text-muted-foreground">{k.hint}</div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Portfolio map */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Portfolio Decision Map</CardTitle>
              <p className="text-sm text-muted-foreground">
                Decision score vs. composite risk. Bubble size ∝ risk-adjusted NPV.
              </p>
            </CardHeader>
            <CardContent>
              <PortfolioChart data={chartData} />
            </CardContent>
          </Card>

          {/* Open decisions */}
          <Card>
            <CardHeader>
              <CardTitle>Decisions Awaiting a Call</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {openDecisions.length === 0 && (
                <p className="text-sm text-muted-foreground">No open decisions.</p>
              )}
              {openDecisions.map((d) => (
                <Link
                  key={d.id}
                  href={`/decisions/${d.id}`}
                  className="block rounded-md border border-border p-3 transition-colors hover:border-primary/50"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{d.recommendation}</span>
                    <Badge variant="warn">{d.status}</Badge>
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{d.question}</p>
                </Link>
              ))}
              <Link
                href="/decisions"
                className="flex items-center gap-1 pt-1 text-sm font-medium text-primary hover:underline"
              >
                Open Decision Workspace <ArrowRight className="h-4 w-4" />
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Assets */}
        <div>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-base font-semibold">Assets</h2>
            <Link href="/assets" className="text-sm font-medium text-primary hover:underline">
              View all
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {assets.map((a) => (
              <AssetCard key={a.id} asset={a} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
