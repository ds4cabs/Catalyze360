import Link from "next/link";
import { TopBar } from "@/components/top-bar";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { getDecisions, getAsset } from "@/lib/data/repository";
import { formatPct } from "@/lib/utils";

export default function DecisionsPage() {
  const decisions = getDecisions();
  return (
    <>
      <TopBar
        title="Decision Workspace"
        subtitle="Catalyze360 captures decisions, not conversations."
      />
      <div className="space-y-4 px-8 py-6">
        {decisions.map((d) => {
          const asset = getAsset(d.assetId);
          return (
            <Link key={d.id} href={`/decisions/${d.id}`}>
              <Card className="transition-colors hover:border-primary/50">
                <CardContent className="space-y-3 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-xs uppercase tracking-wide text-muted-foreground">
                        {asset?.name ?? d.assetId}
                      </div>
                      <div className="mt-0.5 font-semibold">{d.question}</div>
                    </div>
                    <Badge variant={d.status === "Decided" ? "good" : "warn"}>{d.status}</Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="default">{d.recommendation}</Badge>
                    <span className="text-xs text-muted-foreground">
                      Confidence {formatPct(d.confidence)}
                    </span>
                    <Progress
                      value={d.confidence * 100}
                      tone={d.confidence >= 0.67 ? "good" : d.confidence >= 0.34 ? "warn" : "bad"}
                      className="w-32"
                    />
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </>
  );
}
