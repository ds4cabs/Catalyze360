import { NextResponse } from "next/server";
import { getAsset, getDecisionsForAsset } from "@/lib/data/repository";

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const asset = getAsset(params.id);
  if (!asset) {
    return NextResponse.json({ error: "Asset not found" }, { status: 404 });
  }
  return NextResponse.json({ asset, decisions: getDecisionsForAsset(params.id) });
}
