import { TopBar } from "@/components/top-bar";
import { AssetCard } from "@/components/asset-card";
import { getAssets } from "@/lib/data/repository";

export default function AssetsPage() {
  const assets = getAssets();
  return (
    <>
      <TopBar
        title="Assets"
        subtitle="Every asset has its own living, cross-functional workspace."
      />
      <div className="px-8 py-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {assets.map((a) => (
            <AssetCard key={a.id} asset={a} />
          ))}
        </div>
      </div>
    </>
  );
}
