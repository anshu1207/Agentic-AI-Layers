import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { LayerType } from '../types';

interface Props {
  activeLayer: LayerType | null;
}

const ArchitectureGraph: React.FC<Props> = ({ activeLayer }) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    // Use a wider viewbox for horizontal layout
    const width = 800;
    const height = 220;
    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove(); // Clear previous

    // Define horizontal nodes
    const centerY = 140;
    const nodes = [
      { id: LayerType.PERCEPTION, x: 100, y: centerY, label: "Perception" },
      { id: LayerType.MEMORY, x: 300, y: centerY, label: "Memory" },
      { id: LayerType.REASONING, x: 500, y: centerY, label: "Reasoning" },
      { id: LayerType.ACTION, x: 700, y: centerY, label: "Action" }
    ];

    // Define forward links (straight lines)
    const forwardLinks = [
      { source: LayerType.PERCEPTION, target: LayerType.MEMORY },
      { source: LayerType.MEMORY, target: LayerType.REASONING },
      { source: LayerType.REASONING, target: LayerType.ACTION },
    ];

    // Define arrowhead marker
    svg.append("defs").append("marker")
      .attr("id", "arrowhead")
      .attr("viewBox", "0 -5 10 10")
      .attr("refX", 28) // Position at edge of node (r=20 + padding)
      .attr("refY", 0)
      .attr("markerWidth", 6)
      .attr("markerHeight", 6)
      .attr("orient", "auto")
      .append("path")
      .attr("d", "M0,-5L10,0L0,5")
      .attr("fill", "#64748b"); // Slate-500

    // Draw Feedback Loop (Curved Path: Action -> Perception)
    // We draw this first so it's behind nodes if overlap occurs
    const feedbackPath = svg.append("path")
      .attr("d", `M 700,${centerY - 25} C 700,20 100,20 100,${centerY - 25}`)
      .attr("fill", "none")
      .attr("stroke", "#334155") // Darker slate
      .attr("stroke-width", 2)
      .attr("stroke-dasharray", "5,5")
      .attr("marker-end", "url(#arrowhead)");

    // Animate feedback loop if Action is active
    if (activeLayer === LayerType.ACTION) {
      feedbackPath
        .attr("stroke", "#38bdf8")
        .classed("link-active", true);
    }

    // Draw Forward Links
    svg.append("g")
      .selectAll("line")
      .data(forwardLinks)
      .enter()
      .append("line")
      .attr("x1", d => nodes.find(n => n.id === d.source)!.x)
      .attr("y1", d => nodes.find(n => n.id === d.source)!.y)
      .attr("x2", d => nodes.find(n => n.id === d.target)!.x)
      .attr("y2", d => nodes.find(n => n.id === d.target)!.y)
      .attr("stroke", "#475569")
      .attr("stroke-width", 3)
      .attr("class", d => {
         // If activeLayer is Source, animate the link leaving it
         if (activeLayer === d.source) return "link-active";
         return "";
      })
      .attr("marker-end", "url(#arrowhead)");

    // Draw Nodes
    const nodeGroups = svg.append("g")
      .selectAll("g")
      .data(nodes)
      .enter()
      .append("g")
      .attr("transform", d => `translate(${d.x},${d.y})`)
      .attr("class", d => d.id === activeLayer ? "node-active cursor-pointer" : "cursor-pointer");

    // Node Circles
    nodeGroups.append("circle")
      .attr("r", 24)
      .attr("fill", "#1e293b") // Slate-800
      .attr("stroke", d => {
        if (d.id === LayerType.PERCEPTION) return "#60a5fa"; // blue-400
        if (d.id === LayerType.MEMORY) return "#fbbf24"; // amber-400
        if (d.id === LayerType.REASONING) return "#c084fc"; // purple-400
        if (d.id === LayerType.ACTION) return "#4ade80"; // green-400
        return "#94a3b8";
      })
      .attr("stroke-width", 3);

    // Node Labels
    nodeGroups.append("text")
      .text(d => d.label)
      .attr("dy", 45)
      .attr("text-anchor", "middle")
      .attr("fill", "#e2e8f0")
      .attr("font-size", "14px")
      .attr("font-weight", "600");

    // Icons (Emojis for simplicity in D3)
    nodeGroups.append("text")
      .attr("dy", 6)
      .attr("text-anchor", "middle")
      .attr("font-family", "sans-serif")
      .attr("font-size", "18px")
      .text(d => {
        if(d.id === LayerType.PERCEPTION) return "👁️";
        if(d.id === LayerType.MEMORY) return "💾";
        if(d.id === LayerType.REASONING) return "🧠";
        if(d.id === LayerType.ACTION) return "⚡";
        return "";
      });

  }, [activeLayer]);

  return (
    <div className="flex justify-center items-center bg-slate-900 rounded-xl p-4 shadow-xl border border-slate-700/50 w-full overflow-hidden">
      <svg 
        ref={svgRef} 
        width="100%" 
        height="100%" 
        viewBox="0 0 800 220"
        className="w-full h-auto"
        preserveAspectRatio="xMidYMid meet"
      ></svg>
    </div>
  );
};

export default ArchitectureGraph;