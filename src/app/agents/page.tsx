import Link from "next/link";
import {
  FlaskConical,
  Stethoscope,
  Scale,
  TrendingUp,
  Handshake,
  Factory,
  ShieldCheck,
  DollarSign,
  Crown,
} from "lucide-react";
import { TopBar } from "@/components/top-bar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { isAiConfigured } from "@/lib/ai/agents";
import { AGENT_LABELS, type AgentKey } from "@/lib/types";

const ICONS: Record<AgentKey, React.ComponentType<{ className?: string }>> = {
  scientific: FlaskConical,
  clinical: Stethoscope,
  regulatory: Scale,
  commercial: TrendingUp,
  bd: Handshake,
  cmc: Factory,
  ip: ShieldCheck,
  finance: DollarSign,
  executive: Crown,
};

const DESCRIPTIONS: Record<AgentKey, string> = {
  scientific: "Target biology, mechanism, potency, selectivity, and scientific risk.",
  clinical: "Trial design, endpoints, surrogates, timelines, and clinical risk.",
  regulatory: "FDA/EMA precedent, approval pathways, and safety scrutiny.",
  commercial: "Market size, competition, pricing, access, and peak sales.",
  bd: "Partnering, licensing, valuation inflections, and deal optionality.",
  cmc: "Synthesis, formulation, cost of goods, scalability, and supply risk.",
  ip: "Composition-of-matter, freedom-to-operate, and competitor patents.",
  finance: "Spend-to-milestone, NPV, risk-adjusted returns, and funding posture.",
  executive: "Synthesizes every function into one cross-functional recommendation.",
};

export default function AgentsPage() {
  const agents = Object.keys(AGENT_LABELS) as AgentKey[];
  return (
    <>
      <TopBar
        title="AI Agent Layer"
        subtitle="Specialized agents that analyze every asset and answer: what changed, what matters, what to do, and why."
      />
      <div className="space-y-4 px-8 py-6">
        <Card>
          <CardContent className="flex items-center justify-between p-4">
            <div className="text-sm">
              <span className="font-medium">Anthropic Claude API</span>
              <span className="text-muted-foreground">
                {" "}
                — agents run on {process.env.ANTHROPIC_MODEL || "claude-opus-4-8"}.
              </span>
            </div>
            <Badge variant={isAiConfigured ? "good" : "warn"}>
              {isAiConfigured ? "Live" : "Mock mode (no API key)"}
            </Badge>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {agents.map((a) => {
            const Icon = ICONS[a];
            return (
              <Card key={a}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-sm">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-4 w-4" />
                    </span>
                    {AGENT_LABELS[a]}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{DESCRIPTIONS[a]}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Card>
          <CardContent className="p-5 text-sm text-muted-foreground">
            Run any agent live against an asset from its workspace.{" "}
            <Link href="/assets/pcsk9-sm" className="font-medium text-primary hover:underline">
              Open the PCSK9 program →
            </Link>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
