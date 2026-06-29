import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { TopBar } from "@/components/top-bar";
import { Badge } from "@/components/ui/badge";
import { AssetViews } from "@/components/asset-views";
import { getAsset, getAssets, getDecisionsForAsset } from "@/lib/data/repository";
import { ASSET_TYPE_LABELS } from "@/lib/types";

export function generateStaticParams() {
  return getAssets().map((a) => ({ id: a.id }));
}

export default function AssetDetailPage({ params }: { params: { id: string } }) {
  const asset = getAsset(params.id);
  if (!asset) notFound();
  const decisions = getDecisionsForAsset(params.id);

  return (
    <>
      <TopBar title={asset.name} subtitle={asset.subtitle} />
      <div className="px-8 py-6">
        <div className="mb-4 flex items-center justify-between">
          <Link
            href="/assets"
            className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
          >
            <ChevronLeft className="h-4 w-4" /> Back to assets
          </Link>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary">{ASSET_TYPE_LABELS[asset.type]}</Badge>
            {asset.stage && <Badge variant="secondary">{asset.stage}</Badge>}
            <Badge variant="default">{asset.status}</Badge>
            {asset.tags.map((t) => (
              <Badge key={t} variant="outline">
                {t}
              </Badge>
            ))}
          </div>
        </div>

        <AssetViews asset={asset} decisions={decisions} />
      </div>
    </>
  );
}
