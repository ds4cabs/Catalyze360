import { TopBar } from "@/components/top-bar";
import { KnowledgeGraph } from "@/components/knowledge-graph";

export default function KnowledgeGraphPage() {
  return (
    <>
      <TopBar
        title="Knowledge Graph"
        subtitle="Fragmented information connected into a living graph of assets and relationships."
      />
      <div className="px-8 py-6">
        <KnowledgeGraph />
        <p className="mt-3 text-xs text-muted-foreground">
          Illustrative graph for the PCSK9 program. In the full platform this graph is generated from
          linked assets, evidence, patents, trials, and competitors, and powers semantic search.
        </p>
      </div>
    </>
  );
}
