import { NextResponse } from "next/server";
import { getAssets, getPortfolioStats } from "@/lib/data/repository";

export async function GET() {
  return NextResponse.json({ assets: getAssets(), stats: getPortfolioStats() });
}
