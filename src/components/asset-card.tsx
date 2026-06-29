import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import type { Asset } from "@/lib/types";
import { ASSET_TYPE_LABELS } from "@/lib/types";
import { formatDate, scoreTone } from "@/lib/utils";

const STATUS_VARIANT: Record<Asset["status"], "good" | "warn" | "secondary" | "bad"> = {
  Active: "good",
  Watch: "warn",
  "On Hold": "secondary",
  Archived: "bad",
};

export function AssetCard({ asset }: { asset: Asset }) {
  return (
    <Link href={`/assets/${asset.id}`}>
      <Card className="group h-full transition-colors hover:border-primary/50">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                {ASSET_TYPE_LABELS[asset.type]}
              </div>
              <div className="mt-0.5 flex items-center gap-1 font-semibold">
                {asset.name}
                <ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{asset.subtitle}</p>
            </div>
            <Badge variant={STATUS_VARIANT[asset.status]}>{asset.status}</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-muted-foreground">
            {asset.disease && <span>{asset.disease}</span>}
            {asset.modality && <span>{asset.modality}</span>}
            {asset.stage && <span>{asset.stage}</span>}
          </div>

          <div>
            <div className="mb-1 flex justify-between text-xs">
              <span className="text-muted-foreground">Decision Score</span>
              <span className="font-medium">{asset.decisionScore}/100</span>
            </div>
            <Progress value={asset.decisionScore} tone={scoreTone(asset.decisionScore)} />
          </div>
          <div>
            <div className="mb-1 flex justify-between text-xs">
              <span className="text-muted-foreground">Composite Risk</span>
              <span className="font-medium">{asset.riskScore}/100</span>
            </div>
            <Progress value={asset.riskScore} tone={scoreTone(100 - asset.riskScore)} />
          </div>

          <div className="flex items-center justify-between pt-1 text-xs text-muted-foreground">
            <span>
              {asset.npvUsdM ? `NPV $${(asset.npvUsdM / 1000).toFixed(2)}B` : "NPV —"}
            </span>
            <span>Updated {formatDate(asset.updatedAt)}</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
