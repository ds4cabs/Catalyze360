"use client";

import * as React from "react";
import ReactFlow, {
  Background,
  Controls,
  type Node,
  type Edge,
  MarkerType,
} from "reactflow";
import "reactflow/dist/style.css";

// A small, illustrative knowledge graph centered on the PCSK9 program,
// showing how Catalyze360 links assets into a living graph.
const nodes: Node[] = [
  { id: "program", position: { x: 350, y: 200 }, data: { label: "PCSK9 Small-Molecule Program" }, type: "default", style: nodeStyle("#2563eb") },
  { id: "target", position: { x: 80, y: 60 }, data: { label: "Target: PCSK9" }, style: nodeStyle("#16a34a") },
  { id: "disease", position: { x: 80, y: 340 }, data: { label: "Disease: ASCVD" }, style: nodeStyle("#16a34a") },
  { id: "molecule", position: { x: 350, y: 20 }, data: { label: "Molecule: Lead Series" }, style: nodeStyle("#9333ea") },
  { id: "biomarker", position: { x: 350, y: 380 }, data: { label: "Biomarker: LDL-C" }, style: nodeStyle("#9333ea") },
  { id: "comp1", position: { x: 660, y: 60 }, data: { label: "Repatha (Amgen)" }, style: nodeStyle("#dc2626") },
  { id: "comp2", position: { x: 660, y: 200 }, data: { label: "Leqvio (Novartis)" }, style: nodeStyle("#dc2626") },
  { id: "comp3", position: { x: 660, y: 340 }, data: { label: "Enlicitide (Merck)" }, style: nodeStyle("#dc2626") },
  { id: "patent", position: { x: 350, y: 540 }, data: { label: "Patent: COM filing" }, style: nodeStyle("#d97706") },
];

function edge(id: string, source: string, target: string, label?: string): Edge {
  return {
    id,
    source,
    target,
    label,
    animated: source === "program",
    markerEnd: { type: MarkerType.ArrowClosed },
    style: { stroke: "#94a3b8" },
    labelStyle: { fontSize: 11, fill: "#64748b" },
  };
}

const edges: Edge[] = [
  edge("e1", "program", "target", "inhibits"),
  edge("e2", "program", "disease", "treats"),
  edge("e3", "program", "molecule", "lead"),
  edge("e4", "program", "biomarker", "readout"),
  edge("e5", "program", "patent", "protected by"),
  edge("e6", "program", "comp1", "competes"),
  edge("e7", "program", "comp2", "competes"),
  edge("e8", "program", "comp3", "competes"),
];

function nodeStyle(color: string): React.CSSProperties {
  return {
    background: "white",
    border: `2px solid ${color}`,
    borderRadius: 10,
    padding: "8px 12px",
    fontSize: 12,
    fontWeight: 500,
    color: "#0f172a",
    width: 180,
    textAlign: "center",
  };
}

export function KnowledgeGraph() {
  return (
    <div className="h-[640px] w-full rounded-lg border border-border bg-card">
      <ReactFlow nodes={nodes} edges={edges} fitView proOptions={{ hideAttribution: true }}>
        <Background color="#cbd5e1" gap={20} />
        <Controls />
      </ReactFlow>
    </div>
  );
}
