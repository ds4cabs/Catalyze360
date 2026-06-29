import { PrismaClient } from "@prisma/client";
import { ASSETS, DECISIONS } from "../src/lib/data/seed-data";

// Loads the bundled seed dataset (PCSK9 + supporting portfolio) into
// PostgreSQL. Run with: npm run db:seed
const prisma = new PrismaClient();

async function main() {
  console.log("Seeding Catalyze360 database...");

  // Clear in dependency-safe order.
  await prisma.decision.deleteMany();
  await prisma.competitor.deleteMany();
  await prisma.timelineEvent.deleteMany();
  await prisma.risk.deleteMany();
  await prisma.evidence.deleteMany();
  await prisma.lens.deleteMany();
  await prisma.asset.deleteMany();

  for (const a of ASSETS) {
    await prisma.asset.create({
      data: {
        id: a.id,
        name: a.name,
        type: a.type,
        subtitle: a.subtitle,
        disease: a.disease,
        modality: a.modality,
        stage: a.stage,
        status: a.status,
        owner: a.owner,
        decisionScore: a.decisionScore,
        riskScore: a.riskScore,
        npvUsdM: a.npvUsdM,
        tags: a.tags,
        lenses: {
          create: a.lenses.map((l) => ({
            lens: l.lens,
            headline: l.headline,
            body: l.body,
            metrics: l.metrics ?? undefined,
          })),
        },
        evidence: {
          create: a.evidence.map((e) => ({
            id: e.id,
            title: e.title,
            source: e.source,
            sourceType: e.sourceType,
            url: e.url,
            summary: e.summary,
            confidence: e.confidence,
            date: new Date(e.date),
            lens: e.lens,
          })),
        },
        risks: {
          create: a.risks.map((r) => ({
            id: r.id,
            title: r.title,
            category: r.category,
            severity: r.severity,
            likelihood: r.likelihood,
            description: r.description,
            mitigation: r.mitigation,
          })),
        },
        timeline: {
          create: a.timeline.map((t) => ({
            id: t.id,
            date: new Date(t.date),
            title: t.title,
            category: t.category,
            description: t.description,
          })),
        },
        competitors: {
          create: a.competitors.map((c) => ({
            id: c.id,
            company: c.company,
            asset: c.asset,
            modality: c.modality,
            stage: c.stage,
            note: c.note,
          })),
        },
      },
    });
    console.log(`  ✓ ${a.name}`);
  }

  for (const d of DECISIONS) {
    await prisma.decision.create({
      data: {
        id: d.id,
        assetId: d.assetId,
        question: d.question,
        recommendation: d.recommendation,
        reasoning: d.reasoning,
        confidence: d.confidence,
        status: d.status,
        decidedBy: d.decidedBy,
        decidedAt: d.decidedAt ? new Date(d.decidedAt) : null,
        nextActions: d.nextActions,
        evidenceIds: d.evidenceIds,
        unknowns: d.unknowns,
        alternatives: d.alternatives,
      },
    });
  }
  console.log(`  ✓ ${DECISIONS.length} decisions`);
  console.log("Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
