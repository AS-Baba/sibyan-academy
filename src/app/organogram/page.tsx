"use client";

import React from "react";
import ReactFlow, { Background, Controls } from "reactflow";
import "reactflow/dist/style.css";
import dagre from "dagre";
import { organogram } from "../../../public/data/organogram";
import { Download } from "lucide-react";

function buildFlowData(
  tree: any,
  parentId = null,
  nodes: any = [],
  edges: any[] = []
) {
  tree.forEach((node: any) => {
    nodes.push({
      id: node.id,
      data: { label: `${node.name}\n${node.role}` },
      position: { x: 0, y: 0 },
      style: {
        background: "#056839",
        color: "white",
        borderRadius: "12px",
        padding: "10px",
        fontSize: "12px",
        fontWeight: "600",
        textAlign: "center",
        whiteSpace: "pre-line",
      },
    });

    if (parentId) {
      edges.push({
        id: `${parentId}-${node.id}`,
        source: parentId,
        target: node.id,
      });
    }

    if (node.children) buildFlowData(node.children, node.id, nodes, edges);
  });
  return { nodes, edges };
}

export default function OrganogramPage() {
  const { nodes, edges } = buildFlowData(organogram);

  // Apply auto-layout with dagre
  const dagreGraph = new dagre.graphlib.Graph();
  dagreGraph.setDefaultEdgeLabel(() => ({}));
  dagreGraph.setGraph({ rankdir: "TB" });

  nodes.forEach((node: any) =>
    dagreGraph.setNode(node.id, { width: 200, height: 70 })
  );
  edges.forEach((edge) => dagreGraph.setEdge(edge.source, edge.target));
  dagre.layout(dagreGraph);

  nodes.forEach((node: any) => {
    const pos = dagreGraph.node(node.id);
    node.position = { x: pos.x, y: pos.y };
  });

  return (
    <section className="h-screen w-full flex flex-col">
      {/* Top Bar */}
      <div className="w-full bg-[#056839] text-white px-6 py-4 flex justify-between items-center shadow-md mt-[45px]">
        <h1 className="text-lg md:text-2xl font-bold">Organogram</h1>
        <a
          href="/assets/downloadableFiles/organogram.pdf" // Move PDF to /public/assets/downloadableFiles
          download="Organogram.pdf"
          className="inline-flex items-center gap-2 bg-white text-[#056839] px-4 py-2 rounded-lg font-semibold shadow hover:bg-gray-100 transition"
        >
          <Download size={18} />
          Download PDF
        </a>
      </div>

      {/* Organogram Graph */}
      <div className="flex-1">
        <ReactFlow nodes={nodes} edges={edges} fitView>
          <Background />
          <Controls />
        </ReactFlow>
      </div>
    </section>
  );
}
