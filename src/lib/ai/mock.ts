import type { AgentInsight, AgentKey, Asset } from "@/lib/types";
import { AGENT_LABELS } from "@/lib/types";

// Deterministic mock insights so the AI Agent Layer is fully demoable
// without an ANTHROPIC_API_KEY. The structure mirrors a real model
// response exactly, so the UI is identical with or without a key.

const ANGLE: Record<AgentKey, { matters: string; todo: string; why: string }> = {
  scientific: {
    matters:
      "Biochemical potency is strong but cellular translation and oral bioavailability remain the gating scientific risks.",
    todo: "Prioritize medicinal chemistry to close the cellular EC50 gap and generate in vivo PK/PD.",
    why: "Human genetics validate the target; the bottleneck is chemistry, not biology.",
  },
  clinical: {
    matters:
      "LDL-C is an accepted surrogate and the Phase 1 readout is fast and binary, but the efficacy bar is high.",
    todo: "Design a lean SAD/MAD with an early LDL-C readout against the 50-60% class benchmark.",
    why: "A fast human proof-of-concept is the cheapest way to resolve the central uncertainty.",
  },
  regulatory: {
    matters:
      "The approval pathway is well-precedented, but chronic hepatic safety and DDI scrutiny will be intense.",
    todo: "Front-load off-target and hepatocyte safety screening to de-risk the regulatory package.",
    why: "Chronic dosing in a large prevention population raises the safety bar relative to acute indications.",
  },
  commercial: {
    matters:
      "A large prevalent population is underserved by injectable economics; oral access is the differentiation thesis.",
    todo: "Run payer research to quantify the access-expansion opportunity versus generic statins and injectables.",
    why: "Commercial value depends on access positioning, not just matching efficacy.",
  },
  bd: {
    matters:
      "Partnering optionality is high but valuation is capped until oral human proof-of-concept exists.",
    todo: "Hold partnering until a clean Phase 1 LDL-C readout creates a valuation inflection.",
    why: "The inflection is human proof of oral LDL-C lowering; deals struck before it leave value on the table.",
  },
  cmc: {
    matters:
      "Small-molecule cost of goods is a structural advantage over biologics, reinforcing the access thesis.",
    todo: "Advance polymorph/solubility work and lock a convergent, scalable synthetic route.",
    why: "COGS advantage is only realized if formulation and supply are de-risked early.",
  },
  ip: {
    matters:
      "Composition-of-matter is filed, but competitor patent activity makes freedom-to-operate the near-term gate.",
    todo: "Commission a formal FTO analysis before major medicinal-chemistry investment.",
    why: "Investing in a blocked chemical space destroys capital; FTO is cheap insurance.",
  },
  finance: {
    matters:
      "Spend-to-PoC is modest relative to a risk-adjusted multi-billion-dollar opportunity.",
    todo: "Fund a staged bet to the Phase 1 readout, then re-underwrite against differentiation evidence.",
    why: "A binary, fast, cheap readout is the textbook case for staged capital allocation.",
  },
  executive: {
    matters:
      "Validated target, crowded field, credible oral differentiation thesis — a classic staged bet.",
    todo: "Proceed with limited investment focused on potency, oral PK, FTO, and competitor benchmarking.",
    why: "The cross-functional evidence supports a capital-efficient path to a decisive human readout.",
  },
};

export function mockInsight(agent: AgentKey, asset: Asset): AgentInsight {
  const angle = ANGLE[agent];
  const citations = asset.evidence.slice(0, 3).map((e) => ({
    label: e.title,
    source: e.source,
    url: e.url ?? null,
  }));
  const confidence = Math.min(
    0.9,
    Math.max(0.5, asset.decisionScore / 100 + (agent === "executive" ? 0.05 : 0))
  );
  return {
    agent,
    headline: `${AGENT_LABELS[agent]} read on ${asset.name}`,
    whatChanged: `Latest update ${asset.updatedAt}: decision score ${asset.decisionScore}/100, composite risk ${asset.riskScore}/100.`,
    whatMatters: angle.matters,
    whatToDo: angle.todo,
    why: angle.why,
    confidence,
    unknowns: asset.risks.slice(0, 3).map((r) => r.title),
    alternatives: [
      "Accelerate to full investment now.",
      "Out-license / partner pre-proof-of-concept.",
      "Discontinue and redeploy capital.",
    ],
    citations,
    mocked: true,
  };
}
