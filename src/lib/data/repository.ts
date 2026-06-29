import { ASSETS, DECISIONS } from "@/lib/data/seed-data";
import type { Asset, DecisionRecord } from "@/lib/types";

// ─────────────────────────────────────────────────────────────
// Data repository.
//
// The repository abstracts the data source. Out of the box it
// serves the bundled in-memory seed dataset so the platform is
// fully demoable with zero configuration. When a PostgreSQL
// DATABASE_URL is configured, prisma/seed.ts loads the same
// dataset into the database and this layer is the seam where a
// Prisma-backed implementation would be swapped in.
// ─────────────────────────────────────────────────────────────

export function getAssets(): Asset[] {
  return ASSETS;
}

export function getAsset(id: string): Asset | undefined {
  return ASSETS.find((a) => a.id === id);
}

export function getDecisions(): DecisionRecord[] {
  return DECISIONS;
}

export function getDecisionsForAsset(assetId: string): DecisionRecord[] {
  return DECISIONS.filter((d) => d.assetId === assetId);
}

export function getDecision(id: string): DecisionRecord | undefined {
  return DECISIONS.find((d) => d.id === id);
}

export function getPortfolioStats() {
  const assets = getAssets();
  const active = assets.filter((a) => a.status === "Active").length;
  const avgDecision =
    assets.reduce((sum, a) => sum + a.decisionScore, 0) / (assets.length || 1);
  const avgRisk = assets.reduce((sum, a) => sum + a.riskScore, 0) / (assets.length || 1);
  const totalNpv = assets.reduce((sum, a) => sum + (a.npvUsdM ?? 0), 0);
  const openDecisions = getDecisions().filter((d) => d.status === "Open").length;
  return {
    assetCount: assets.length,
    activeCount: active,
    avgDecisionScore: Math.round(avgDecision),
    avgRiskScore: Math.round(avgRisk),
    totalNpvUsdM: totalNpv,
    openDecisions,
  };
}
