import { NextRequest, NextResponse } from "next/server";
import { getAsset } from "@/lib/data/repository";
import { runAgent, isAiConfigured } from "@/lib/ai/agents";
import type { AgentKey } from "@/lib/types";
import { AGENT_LABELS } from "@/lib/types";

const VALID_AGENTS = Object.keys(AGENT_LABELS) as AgentKey[];

export async function POST(req: NextRequest) {
  let body: { agent?: string; assetId?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { agent, assetId } = body;
  if (!agent || !VALID_AGENTS.includes(agent as AgentKey)) {
    return NextResponse.json(
      { error: `agent must be one of: ${VALID_AGENTS.join(", ")}` },
      { status: 400 }
    );
  }
  if (!assetId) {
    return NextResponse.json({ error: "assetId is required" }, { status: 400 });
  }

  const asset = getAsset(assetId);
  if (!asset) {
    return NextResponse.json({ error: `Asset not found: ${assetId}` }, { status: 404 });
  }

  const insight = await runAgent(agent as AgentKey, asset);
  return NextResponse.json({ insight, aiConfigured: isAiConfigured });
}
