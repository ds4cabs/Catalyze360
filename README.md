# Catalyze360

### AI-Native Decision Intelligence Platform for Drug Discovery & Development

Catalyze360 is an AI-native decision intelligence platform that connects every function across the pharmaceutical value chain into one unified workspace.

Unlike SharePoint, Jira, Slack, or Benchling, Catalyze360 is **not designed to store information** — it is designed to help organizations **make better decisions**.

- Instead of organizing around documents, it organizes around **Assets**.
- Instead of conversations, it captures **Decisions**.
- Instead of dashboards, it provides **Intelligence**.

> Traditional systems answer: *Where is the information?*
> Catalyze360 answers: **What should we do next?**

The flagship demo asset is the **PCSK9 Small-Molecule Program**.

### 🌐 Live demo: **https://ds4cabs.github.io/Catalyze360/**

The live demo is a static export deployed to GitHub Pages. It runs the AI Agent
Layer client-side in deterministic mock mode (Pages has no server). To run the
full platform with live AI and a database, see *Getting Started* below.

---

## ✨ What's in this MVP

| Capability | Description |
|---|---|
| **Executive Dashboard** | Portfolio KPIs, a decision-vs-risk portfolio map (Recharts), and decisions awaiting a call. |
| **Asset Workspaces** | Every asset has a living workspace with **17 cross-functional lenses** (Overview, Scientific, Clinical, Regulatory, Commercial, BD, CMC, IP, Finance, Evidence, Risks, Competitors, Patents, Publications, Timeline, Decision History, AI Summary). |
| **AI Agent Layer** | 9 specialized agents (Scientific, Clinical, Regulatory, Commercial, BD, CMC, IP, Finance, Executive). Every insight answers *what changed / what matters / what to do / why* with confidence, unknowns, alternatives, and **source citations** — no black box. |
| **Decision Workspace** | Structured decision records: question → recommendation → reasoning → next actions, with linked evidence and explicit unknowns & alternatives. |
| **Knowledge Graph** | Interactive React Flow graph linking targets, diseases, molecules, biomarkers, patents, and competitors. |
| **Explainable AI** | Built on the Anthropic Claude API, with a deterministic **mock mode** so the platform runs with zero configuration. |

---

## 🧱 Tech Stack

**Frontend:** Next.js 14 (App Router) · React 18 · TypeScript · Tailwind CSS · shadcn/ui-style components · React Query · React Flow · Recharts

**Backend:** Next.js API Routes · Prisma ORM · PostgreSQL · pgvector (semantic search target)

**AI:** Anthropic Claude API · RAG-ready prompt templates · explainable agent contracts

---

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. (Optional) configure environment
cp .env.example .env
# The app runs fully WITHOUT any configuration:
#   • No DATABASE_URL  → serves the bundled in-memory seed dataset
#   • No ANTHROPIC_API_KEY → AI Agent Layer returns deterministic mock insights

# 3. Run the dev server
npm run dev
# open http://localhost:3000
```

### Optional: enable the database

```bash
# set DATABASE_URL in .env, then:
npm run db:generate   # generate the Prisma client
npm run db:push       # create tables
npm run db:seed       # load the PCSK9 + portfolio seed dataset
```

### Optional: enable live AI

Set `ANTHROPIC_API_KEY` in `.env`. Agents will then call the Claude API
(`ANTHROPIC_MODEL`, default `claude-opus-4-8`) and return live, cited analyses.
Without a key, the platform is still fully demoable via mock mode.

---

## 🗂️ Project Structure

```
src/
  app/
    page.tsx                 Executive Dashboard
    assets/                  Asset list + [id] workspace (cross-functional lenses)
    decisions/               Decision Workspace + [id] decision record
    knowledge-graph/         Interactive knowledge graph
    agents/                  AI Agent Layer overview
    api/                     agents · assets · decisions route handlers
  components/                sidebar, top bar, AI insight panel, charts, UI primitives
  lib/
    types.ts                 Core domain model (Asset, Decision, Evidence, Risk, …)
    data/                    In-memory seed dataset (PCSK9) + repository
    ai/                      Claude client, prompt templates, agent orchestrator, mock
prisma/
  schema.prisma              Asset-centered relational model (+ pgvector)
  seed.ts                    Loads the seed dataset into PostgreSQL
docs/
  Catalyze360_MVP_Specification.md
```

---

## 🗺️ Roadmap

- **Phase 1 — ✅ in this MVP:** Sidebar, Executive Dashboard, Asset pages, seed data.
- **Phase 2:** PostgreSQL + Prisma persistence, full CRUD, Evidence Library, Risk module.
- **Phase 3:** Live AI agents, Decision Workspace authoring, executive summaries.
- **Phase 4:** Knowledge graph generation, pgvector semantic search, portfolio analytics.
- **Phase 5:** Reports, notifications, collaboration, version history.

See [`docs/Catalyze360_MVP_Specification.md`](docs/Catalyze360_MVP_Specification.md) for the full specification.

---

## 📈 Long-Term Vision

Catalyze360 evolves into the operating system for pharmaceutical decision-making — sitting above Benchling, Veeva, LIMS, ELNs, CRM, and document repositories, connecting fragmented information into a living knowledge graph. Specialized AI agents continuously analyze scientific, clinical, regulatory, commercial, IP, and business development evidence to support transparent, traceable, cross-functional decisions.

---

## 📄 License

MIT © ds4cabs
