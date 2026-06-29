import Anthropic from "@anthropic-ai/sdk";
import type { AgentInsight, AgentKey, Asset } from "@/lib/types";
import { SYSTEM_PROMPT, buildUserPrompt } from "@/lib/ai/prompts";
import { mockInsight } from "@/lib/ai/mock";

// ─────────────────────────────────────────────────────────────
// AI Agent Layer orchestrator.
//
// Runs a specialized agent over an asset and returns an explainable
// AgentInsight. Falls back to a deterministic mock when no
// ANTHROPIC_API_KEY is configured, so the platform is fully usable
// without external dependencies.
// ─────────────────────────────────────────────────────────────

const MODEL = process.env.ANTHROPIC_MODEL || "claude-opus-4-8";

export const isAiConfigured = Boolean(process.env.ANTHROPIC_API_KEY);

function extractJson(text: string): Record<string, unknown> | null {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start === -1 || end === -1 || end < start) return null;
  try {
    return JSON.parse(text.slice(start, end + 1));
  } catch {
    return null;
  }
}

export async function runAgent(agent: AgentKey, asset: Asset): Promise<AgentInsight> {
  if (!isAiConfigured) {
    return mockInsight(agent, asset);
  }

  try {
    const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
    const message = await client.messages.create({
      model: MODEL,
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content: buildUserPrompt(agent, asset) }],
    });

    const text = message.content
      .filter((b): b is Anthropic.TextBlock => b.type === "text")
      .map((b) => b.text)
      .join("\n");

    const parsed = extractJson(text);
    if (!parsed) return mockInsight(agent, asset);

    return {
      agent,
      headline: String(parsed.headline ?? `${agent} analysis`),
      whatChanged: String(parsed.whatChanged ?? ""),
      whatMatters: String(parsed.whatMatters ?? ""),
      whatToDo: String(parsed.whatToDo ?? ""),
      why: String(parsed.why ?? ""),
      confidence: Number(parsed.confidence ?? 0.6),
      unknowns: Array.isArray(parsed.unknowns) ? (parsed.unknowns as string[]) : [],
      alternatives: Array.isArray(parsed.alternatives)
        ? (parsed.alternatives as string[])
        : [],
      citations: Array.isArray(parsed.citations)
        ? (parsed.citations as AgentInsight["citations"])
        : [],
      mocked: false,
    };
  } catch (err) {
    console.error("Agent run failed, falling back to mock:", err);
    return mockInsight(agent, asset);
  }
}
