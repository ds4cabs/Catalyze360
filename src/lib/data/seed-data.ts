import type { Asset, DecisionRecord } from "@/lib/types";

// ─────────────────────────────────────────────────────────────
// In-memory seed dataset.
//
// This is the single source of truth that the app falls back to
// when no DATABASE_URL is configured, and is also used by
// prisma/seed.ts to populate PostgreSQL. The flagship asset is the
// PCSK9 Small-Molecule Program described in the MVP specification.
// ─────────────────────────────────────────────────────────────

export const PCSK9: Asset = {
  id: "pcsk9-sm",
  name: "PCSK9 Small-Molecule Program",
  type: "PROGRAM",
  subtitle: "Oral small-molecule PCSK9 inhibitor for ASCVD",
  disease: "Hypercholesterolemia / ASCVD",
  modality: "Small Molecule",
  stage: "Discovery",
  status: "Active",
  owner: "Translational Medicine",
  updatedAt: "2026-06-24",
  decisionScore: 62,
  riskScore: 48,
  npvUsdM: 1850,
  tags: ["cardiovascular", "oral", "lipid-lowering", "validated-target"],
  lenses: [
    {
      lens: "Overview",
      headline: "Clinically validated target, crowded landscape, oral differentiation thesis",
      body:
        "PCSK9 is one of the most robustly validated targets in cardiovascular medicine, supported by human loss-of-function genetics that confer lifelong LDL-C reduction without apparent harm. Two marketed monoclonal antibodies (evolocumab, alirocumab) and an siRNA (inclisiran) have established the class commercially. The strategic question for an oral small molecule is differentiation: convenience, cost of goods, and access versus injectables, while reaching antibody-like LDL-C lowering.",
      metrics: [
        { label: "Decision Score", value: "62 / 100", trend: "up" },
        { label: "Composite Risk", value: "48 / 100", trend: "down" },
        { label: "Projected NPV", value: "$1.85B", trend: "flat" },
        { label: "Target Validation", value: "High", trend: "flat" },
      ],
    },
    {
      lens: "Scientific",
      headline: "Disrupting PCSK9–LDLR protein–protein interaction with an oral chemotype",
      body:
        "The mechanistic goal is to block the PCSK9–LDL receptor interaction or promote intracellular PCSK9 degradation, increasing hepatic LDLR recycling and lowering circulating LDL-C. The lead series shows single-digit nanomolar biochemical potency but sub-optimal cellular translation and moderate hepatic selectivity. Key scientific risks are achieving antibody-comparable LDL-C lowering from an oral agent and demonstrating a clean off-target profile against related proprotein convertases.",
      metrics: [
        { label: "Lead Biochem IC50", value: "3.4 nM" },
        { label: "Cellular EC50", value: "180 nM" },
        { label: "Selectivity (vs PCSK family)", value: ">50x" },
      ],
    },
    {
      lens: "Clinical",
      headline: "Well-trodden Phase 1–3 path with LDL-C as accepted surrogate",
      body:
        "The clinical pathway is de-risked by precedent: LDL-C is an accepted regulatory surrogate, and CVOT design templates exist (FOURIER, ODYSSEY, ORION). A Phase 1 SAD/MAD in healthy volunteers and hypercholesterolemic patients would read out LDL-C lowering quickly. The differentiation bar is steep — competitors anchor expectations at 50–60% LDL-C reduction.",
      metrics: [
        { label: "Surrogate Endpoint", value: "LDL-C" },
        { label: "Competitor LDL-C Benchmark", value: "50-60%" },
        { label: "Est. Time to PoC", value: "~18 mo" },
      ],
    },
    {
      lens: "Regulatory",
      headline: "Clear FDA/EMA precedent; CVOT likely required for broad label",
      body:
        "Approvals in the class relied on LDL-C lowering for initial indications, with cardiovascular outcomes trials supporting expanded labels. An oral PCSK9 inhibitor would follow a comparable route. Drug–drug interaction and hepatic safety monitoring will be scrutinized given chronic dosing in a large primary/secondary prevention population.",
    },
    {
      lens: "Commercial",
      headline: "Large prevalent population; oral access advantage vs injectables",
      body:
        "ASCVD and familial hypercholesterolemia represent a large, chronically treated population currently underserved by injectable economics and adherence. An oral PCSK9 inhibitor priced between statins and injectables could expand access materially, but must contend with generic statins/ezetimibe as first line and entrenched payer step edits.",
      metrics: [
        { label: "US Eligible Patients", value: "~18M" },
        { label: "Peak Sales (risk-adj.)", value: "$1.2B" },
        { label: "Class Precedent", value: "2 mAbs, 1 siRNA" },
      ],
    },
    {
      lens: "Business Development",
      headline: "Partnering optionality high once oral PoC is demonstrated",
      body:
        "Multiple large cardiometabolic players lack a differentiated oral PCSK9 asset. A clean Phase 1 LDL-C readout would create meaningful partnering or licensing optionality. Pre-PoC, valuation is capped by the crowded landscape; the inflection is human proof of oral LDL-C lowering.",
    },
    {
      lens: "CMC",
      headline: "Favorable cost of goods vs biologics; standard oral formulation",
      body:
        "A small molecule offers a substantial cost-of-goods and supply-chain advantage over antibodies and siRNA, supporting the access thesis. Synthetic route is convergent with no exotic reagents identified. Polymorph and solubility work is early; oral bioavailability optimization remains the gating chemistry effort.",
    },
    {
      lens: "Intellectual Property",
      headline: "Composition-of-matter filed; freedom-to-operate analysis pending",
      body:
        "A composition-of-matter application covering the lead chemotype has been filed. The broader PCSK9 small-molecule space has growing patent activity from several competitors, making a formal freedom-to-operate (FTO) analysis a near-term priority before significant medicinal-chemistry investment.",
    },
    {
      lens: "Finance",
      headline: "Capital-efficient to human PoC relative to peak opportunity",
      body:
        "Estimated spend to a Phase 1 LDL-C readout is modest relative to the risk-adjusted peak opportunity, and the readout is binary and fast. Recommendation framing is staged investment: fund to PoC, then re-underwrite against differentiation evidence.",
      metrics: [
        { label: "Spend to PoC", value: "~$45M" },
        { label: "Risk-adj. NPV", value: "$1.85B" },
        { label: "Funding Posture", value: "Staged" },
      ],
    },
  ],
  evidence: [
    {
      id: "ev-1",
      title: "Loss-of-function PCSK9 variants and protection from coronary heart disease",
      source: "NEJM (Cohen et al.)",
      sourceType: "Publication",
      url: "https://pubmed.ncbi.nlm.nih.gov/16554528/",
      summary:
        "Nonsense mutations in PCSK9 associated with ~28% reduction in LDL-C and ~88% reduction in CHD risk, establishing human genetic validation of the target.",
      confidence: 0.97,
      date: "2006-03-23",
      lens: ["Scientific", "Overview"],
    },
    {
      id: "ev-2",
      title: "FOURIER: Evolocumab and clinical outcomes in patients with cardiovascular disease",
      source: "NEJM (Sabatine et al.)",
      sourceType: "Trial",
      url: "https://pubmed.ncbi.nlm.nih.gov/28304224/",
      summary:
        "Evolocumab reduced LDL-C by ~59% and lowered the risk of cardiovascular events, anchoring the efficacy benchmark for the class.",
      confidence: 0.95,
      date: "2017-05-04",
      lens: ["Clinical", "Commercial"],
    },
    {
      id: "ev-3",
      title: "ORION-10/11: Inclisiran twice-yearly for LDL-C lowering",
      source: "NEJM (Ray et al.)",
      sourceType: "Trial",
      url: "https://pubmed.ncbi.nlm.nih.gov/32187462/",
      summary:
        "siRNA against PCSK9 achieved sustained ~50% LDL-C reduction with twice-yearly dosing, raising the convenience bar an oral agent must beat.",
      confidence: 0.93,
      date: "2020-03-18",
      lens: ["Clinical", "Competitors"],
    },
    {
      id: "ev-4",
      title: "Emerging oral macrocyclic PCSK9 inhibitors (competitor disclosures)",
      source: "Company R&D Day / SEC filings",
      sourceType: "News",
      summary:
        "At least one competitor has disclosed an oral macrocyclic peptide PCSK9 inhibitor in clinical development, signaling that oral PCSK9 inhibition is technically achievable and competitively active.",
      confidence: 0.7,
      date: "2025-11-12",
      lens: ["Competitors", "Business Development"],
    },
    {
      id: "ev-5",
      title: "Internal lead series SAR and hepatic selectivity package",
      source: "Catalyze360 ELN",
      sourceType: "Internal",
      summary:
        "Lead series achieves 3.4 nM biochemical potency with >50x selectivity over related convertases; cellular translation (EC50 180 nM) is the current optimization gap.",
      confidence: 0.82,
      date: "2026-05-30",
      lens: ["Scientific", "CMC"],
    },
  ],
  risks: [
    {
      id: "risk-1",
      title: "Insufficient differentiation vs injectables",
      category: "Commercial",
      severity: "High",
      likelihood: "Likely",
      description:
        "Marketed antibodies and siRNA set a 50-60% LDL-C lowering bar with strong outcomes data. An oral agent that only matches efficacy may struggle on reimbursement against entrenched options.",
      mitigation:
        "Define a target product profile centered on oral convenience + access pricing; pursue payer research early to quantify the access expansion thesis.",
    },
    {
      id: "risk-2",
      title: "Cellular potency / oral bioavailability gap",
      category: "Scientific",
      severity: "High",
      likelihood: "Possible",
      description:
        "Biochemical potency does not yet translate to cellular EC50, and oral PK is unoptimized — the core technical risk to a human LDL-C readout.",
      mitigation:
        "Focused medicinal chemistry on permeability and efflux; prioritize a tool compound for in vivo PK/PD before scale-up.",
    },
    {
      id: "risk-3",
      title: "Freedom-to-operate uncertainty",
      category: "Intellectual Property",
      severity: "Medium",
      likelihood: "Possible",
      description:
        "Growing competitor patent activity in PCSK9 small molecules could constrain the chemical space available to the lead series.",
      mitigation:
        "Commission a formal FTO analysis before major med-chem investment; design around blocking claims early.",
    },
    {
      id: "risk-4",
      title: "Chronic hepatic safety scrutiny",
      category: "Regulatory",
      severity: "Medium",
      likelihood: "Possible",
      description:
        "Chronic dosing in a large prevention population raises the bar on hepatic safety and drug-drug interactions for an oral agent.",
      mitigation:
        "Front-load off-target and hepatocyte safety screening; build a clean DDI package into early development.",
    },
  ],
  timeline: [
    {
      id: "tl-1",
      date: "2025-09-01",
      title: "Program initiated",
      category: "Overview",
      description: "PCSK9 small-molecule program formally chartered under Translational Medicine.",
    },
    {
      id: "tl-2",
      date: "2026-01-15",
      title: "Lead series nominated",
      category: "Scientific",
      description: "Lead chemotype selected with 3.4 nM biochemical potency and >50x selectivity.",
    },
    {
      id: "tl-3",
      date: "2026-03-20",
      title: "Composition-of-matter patent filed",
      category: "Intellectual Property",
      description: "Initial COM application filed covering the lead chemotype.",
    },
    {
      id: "tl-4",
      date: "2026-06-24",
      title: "Decision review: continue investment?",
      category: "Decision History",
      description: "Cross-functional decision review convened to assess continued investment.",
    },
  ],
  competitors: [
    {
      id: "comp-1",
      company: "Amgen",
      asset: "Repatha (evolocumab)",
      modality: "mAb",
      stage: "Approved",
      note: "~59% LDL-C reduction; established CVOT (FOURIER).",
    },
    {
      id: "comp-2",
      company: "Regeneron / Sanofi",
      asset: "Praluent (alirocumab)",
      modality: "mAb",
      stage: "Approved",
      note: "Approved antibody with outcomes data (ODYSSEY).",
    },
    {
      id: "comp-3",
      company: "Novartis",
      asset: "Leqvio (inclisiran)",
      modality: "siRNA",
      stage: "Approved",
      note: "Twice-yearly dosing; convenience benchmark.",
    },
    {
      id: "comp-4",
      company: "Merck",
      asset: "Enlicitide (oral macrocyclic)",
      modality: "Small Molecule",
      stage: "Phase 3",
      note: "Oral PCSK9 inhibitor establishing oral feasibility.",
    },
  ],
};

// Supporting portfolio assets so the dashboard reflects a portfolio.
export const KRAS: Asset = {
  id: "kras-g12d",
  name: "KRAS G12D Program",
  type: "PROGRAM",
  subtitle: "Oral KRAS G12D inhibitor for solid tumors",
  disease: "Pancreatic / Colorectal Cancer",
  modality: "Small Molecule",
  stage: "Preclinical",
  status: "Active",
  owner: "Oncology Research",
  updatedAt: "2026-06-18",
  decisionScore: 71,
  riskScore: 55,
  npvUsdM: 3200,
  tags: ["oncology", "oral", "high-unmet-need"],
  lenses: [
    {
      lens: "Overview",
      headline: "High unmet need, fast-moving competitive field",
      body:
        "KRAS G12D is a high-value oncology target with large unmet need in pancreatic and colorectal cancer. The field is moving quickly following G12C precedent; differentiation will hinge on potency, selectivity over wild-type KRAS, and CNS penetration.",
      metrics: [
        { label: "Decision Score", value: "71 / 100", trend: "up" },
        { label: "Composite Risk", value: "55 / 100", trend: "flat" },
        { label: "Projected NPV", value: "$3.2B", trend: "up" },
      ],
    },
  ],
  evidence: [],
  risks: [],
  timeline: [],
  competitors: [],
};

export const NASH: Asset = {
  id: "nash-fgf21",
  name: "FGF21 Analog (MASH)",
  type: "PROGRAM",
  subtitle: "Long-acting FGF21 analog for metabolic dysfunction-associated steatohepatitis",
  disease: "MASH / NASH",
  modality: "Biologic",
  stage: "Phase 1",
  status: "Watch",
  owner: "Metabolic Disease",
  updatedAt: "2026-05-29",
  decisionScore: 44,
  riskScore: 63,
  npvUsdM: 900,
  tags: ["metabolic", "biologic", "fibrosis"],
  lenses: [
    {
      lens: "Overview",
      headline: "Promising fibrosis signal, crowded and capital-intensive indication",
      body:
        "FGF21 analogs have shown encouraging effects on liver fat and fibrosis biomarkers, but MASH is a capital-intensive, competitive indication with a recently shifting regulatory and commercial landscape. Decision posture is watch-and-validate.",
      metrics: [
        { label: "Decision Score", value: "44 / 100", trend: "down" },
        { label: "Composite Risk", value: "63 / 100", trend: "up" },
        { label: "Projected NPV", value: "$0.9B", trend: "down" },
      ],
    },
  ],
  evidence: [],
  risks: [],
  timeline: [],
  competitors: [],
};

export const ASSETS: Asset[] = [PCSK9, KRAS, NASH];

export const DECISIONS: DecisionRecord[] = [
  {
    id: "dec-1",
    assetId: "pcsk9-sm",
    question: "Should we continue investing in a PCSK9 small-molecule program?",
    recommendation: "Proceed with Limited Investment",
    reasoning:
      "PCSK9 is a clinically validated target with strong human genetics. However, the competitive landscape is crowded with antibodies, siRNA therapies, and emerging oral approaches. Continued investment should focus on demonstrating meaningful differentiation in efficacy, oral bioavailability, safety, manufacturability, and intellectual property. The fast, binary nature of a Phase 1 LDL-C readout makes a staged, capital-efficient bet to human proof-of-concept attractive.",
    confidence: 0.68,
    status: "Decided",
    decidedBy: "Executive Committee",
    decidedAt: "2026-06-24",
    nextActions: [
      "Improve potency (close the cellular EC50 gap)",
      "Optimize oral PK",
      "Perform freedom-to-operate analysis",
      "Benchmark competitor programs",
    ],
    evidenceIds: ["ev-1", "ev-2", "ev-3", "ev-4", "ev-5"],
    unknowns: [
      "Can an oral agent reach antibody-comparable LDL-C lowering?",
      "Is there clear freedom-to-operate for the lead chemotype?",
      "What pricing/access positioning differentiates vs injectables?",
    ],
    alternatives: [
      "Full investment: accelerate to a competitive oral program now.",
      "Out-license / partner the asset pre-PoC.",
      "Discontinue and redeploy capital to higher-differentiation targets.",
    ],
  },
  {
    id: "dec-2",
    assetId: "kras-g12d",
    question: "Do we advance the KRAS G12D series into IND-enabling studies?",
    recommendation: "Advance",
    reasoning:
      "High unmet need and a strong preclinical package justify advancing into IND-enabling studies, contingent on confirming wild-type KRAS selectivity margins.",
    confidence: 0.74,
    status: "Open",
    nextActions: [
      "Confirm wild-type selectivity margin",
      "Finalize tox species selection",
      "Lock GMP synthetic route",
    ],
    evidenceIds: [],
    unknowns: ["Durability of response in resistant models"],
    alternatives: ["Delay one quarter to expand the safety package."],
  },
];
