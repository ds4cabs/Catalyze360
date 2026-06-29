// ─────────────────────────────────────────────────────────────
// Catalyze360 core domain types
//
// Catalyze360 organizes around Assets, captures Decisions, and
// produces Intelligence. These types are the shared contract used
// by both the Prisma-backed data layer and the in-memory seed
// dataset, so the app runs with or without a database.
// ─────────────────────────────────────────────────────────────

export type AssetType =
  | "TARGET"
  | "PROGRAM"
  | "MOLECULE"
  | "DISEASE"
  | "BIOMARKER"
  | "COMPANY"
  | "COMPETITOR"
  | "CLINICAL_TRIAL"
  | "PUBLICATION"
  | "PATENT"
  | "REGULATORY_EVENT"
  | "TECHNOLOGY_PLATFORM";

export type AssetStage =
  | "Discovery"
  | "Preclinical"
  | "Phase 1"
  | "Phase 2"
  | "Phase 3"
  | "Filed"
  | "Approved";

export type AssetStatus = "Active" | "On Hold" | "Watch" | "Archived";

export type FunctionLens =
  | "Overview"
  | "Scientific"
  | "Clinical"
  | "Regulatory"
  | "Commercial"
  | "Business Development"
  | "CMC"
  | "Intellectual Property"
  | "Finance"
  | "Evidence"
  | "Risks"
  | "Competitors"
  | "Patents"
  | "Publications"
  | "Timeline"
  | "Decision History"
  | "AI Summary";

export type AgentKey =
  | "scientific"
  | "clinical"
  | "regulatory"
  | "commercial"
  | "bd"
  | "cmc"
  | "ip"
  | "finance"
  | "executive";

export type RiskSeverity = "Low" | "Medium" | "High" | "Critical";
export type RiskLikelihood = "Unlikely" | "Possible" | "Likely" | "Almost Certain";

export interface EvidenceItem {
  id: string;
  title: string;
  source: string; // e.g. PubMed, ClinicalTrials.gov, USPTO
  sourceType: "Publication" | "Trial" | "Patent" | "Regulatory" | "Internal" | "News";
  url?: string;
  summary: string;
  confidence: number; // 0..1
  date: string; // ISO date
  lens: FunctionLens[];
}

export interface RiskItem {
  id: string;
  title: string;
  category: FunctionLens;
  severity: RiskSeverity;
  likelihood: RiskLikelihood;
  description: string;
  mitigation: string;
}

export interface TimelineEvent {
  id: string;
  date: string; // ISO date
  title: string;
  category: FunctionLens;
  description: string;
}

export interface LensContent {
  lens: FunctionLens;
  headline: string;
  body: string;
  metrics?: { label: string; value: string; trend?: "up" | "down" | "flat" }[];
}

export interface DecisionRecord {
  id: string;
  assetId: string;
  question: string;
  recommendation: string;
  reasoning: string;
  confidence: number; // 0..1
  status: "Open" | "Decided" | "Revisit";
  decidedBy?: string;
  decidedAt?: string; // ISO date
  nextActions: string[];
  evidenceIds: string[];
  unknowns: string[];
  alternatives: string[];
}

export interface Asset {
  id: string;
  name: string;
  type: AssetType;
  subtitle: string;
  disease?: string;
  modality?: string;
  stage?: AssetStage;
  status: AssetStatus;
  owner: string;
  updatedAt: string; // ISO date
  // KPI-ish numbers for the executive dashboard
  decisionScore: number; // 0..100 composite "should we invest" score
  riskScore: number; // 0..100
  npvUsdM?: number; // projected net present value, $M
  tags: string[];
  lenses: LensContent[];
  evidence: EvidenceItem[];
  risks: RiskItem[];
  timeline: TimelineEvent[];
  competitors: CompetitorRow[];
}

export interface CompetitorRow {
  id: string;
  company: string;
  asset: string;
  modality: string;
  stage: AssetStage;
  note: string;
}

export interface AgentInsight {
  agent: AgentKey;
  headline: string;
  whatChanged: string;
  whatMatters: string;
  whatToDo: string;
  why: string;
  confidence: number; // 0..1
  unknowns: string[];
  alternatives: string[];
  citations: { label: string; source: string; url?: string | null }[];
  mocked: boolean;
}

export const AGENT_LABELS: Record<AgentKey, string> = {
  scientific: "Scientific Agent",
  clinical: "Clinical Agent",
  regulatory: "Regulatory Agent",
  commercial: "Commercial Agent",
  bd: "BD Agent",
  cmc: "CMC Agent",
  ip: "IP Agent",
  finance: "Finance Agent",
  executive: "Executive Agent",
};

export const ASSET_TYPE_LABELS: Record<AssetType, string> = {
  TARGET: "Drug Target",
  PROGRAM: "Drug Program",
  MOLECULE: "Molecule",
  DISEASE: "Disease",
  BIOMARKER: "Biomarker",
  COMPANY: "Company",
  COMPETITOR: "Competitor",
  CLINICAL_TRIAL: "Clinical Trial",
  PUBLICATION: "Publication",
  PATENT: "Patent",
  REGULATORY_EVENT: "Regulatory Event",
  TECHNOLOGY_PLATFORM: "Technology Platform",
};

export const FUNCTION_LENSES: FunctionLens[] = [
  "Overview",
  "Scientific",
  "Clinical",
  "Regulatory",
  "Commercial",
  "Business Development",
  "CMC",
  "Intellectual Property",
  "Finance",
  "Evidence",
  "Risks",
  "Competitors",
  "Patents",
  "Publications",
  "Timeline",
  "Decision History",
  "AI Summary",
];
