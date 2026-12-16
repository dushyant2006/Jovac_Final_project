import { useEffect, useRef, useState } from "react";
import cytoscape from "cytoscape";
import { Maximize, Minus, Plus } from "lucide-react";

const colors: Record<string, string> = {
  CASE: "#345849",
  COURT: "#637e98",
  ACT: "#a27c45",
  SECTION: "#987866",
  PERSON: "#766b91",
  ORGANIZATION: "#607c7b",
  LEGAL_CONCEPT: "#83956a",
  DATE: "#8b8b8b",
};

export default function KnowledgeGraph({
  edges,
}: {
  edges: any[];
}) {
  const container = useRef<HTMLDivElement>(null);
  const graph = useRef<cytoscape.Core | null>(null);
  const [selected, setSelected] = useState<any>(null);

  useEffect(() => {
    if (!container.current) return;

    const nodes = new Map<string, any>();
    const links: any[] = [];

    edges.forEach((edge, index) => {
      nodes.set(edge.source, {
        data: {
          id: edge.source,
          label: edge.sourceName,
          type: edge.sourceType,
          color: colors[edge.sourceType] || "#345849",
        },
      });

      nodes.set(edge.target, {
        data: {
          id: edge.target,
          label: edge.targetName,
          type: edge.targetType,
          color: colors[edge.targetType] || "#345849",
        },
      });

      links.push({
        data: {
          id: `edge-${index}`,
          source: edge.source,
          target: edge.target,
          label: edge.evidence?.type || "RELATED_TO",
          evidence: edge.evidence,
        },
      });
    });

    const cy = cytoscape({
      container: container.current,
      elements: [...nodes.values(), ...links],

      style: [
        {
          selector: "node",
          style: {
            "background-color": "data(color)",
            label: "data(label)",
            color: "#28332d",
            "font-size": 11,
            "text-valign": "bottom",
            "text-margin-y": 8,
            "text-wrap": "wrap",
            "text-max-width": "120px",
            width: 28,
            height: 28,
          },
        },
        {
          selector: "edge",
          style: {
            width: 1.5,
            "line-color": "#b5bcb5",
            "target-arrow-color": "#9ba69c",
            "target-arrow-shape": "triangle",
            "curve-style": "bezier",
            label: "data(label)",
            "font-size": 8,
            color: "#69736b",
            "text-background-color": "#faf9f6",
            "text-background-opacity": 1,
          },
        },
        {
          selector: ":selected",
          style: {
            "border-width": 3,
            "border-color": "#203c30",
          },
        },
      ],

      layout: {
        name: "cose",
        animate: false,
        padding: 60,
        nodeRepulsion: () => 8000,
      },

      minZoom: 0.15,
      maxZoom: 3,
    });

    graph.current = cy;

    cy.on("tap", "node, edge", (event) => {
      setSelected(event.target.data());
    });

    return () => {
      cy.destroy();
      graph.current = null;
    };
  }, [edges]);

  return (
    <div className="graph-wrapper">
      <div className="graph-toolbar">
        <span>Knowledge network</span>

        <div className="button-group">
          <button
            className="icon-button"
            title="Zoom in"
            onClick={() =>
              graph.current?.zoom(
                graph.current.zoom() * 1.2
              )
            }
          >
            <Plus size={17} />
          </button>

          <button
            className="icon-button"
            title="Zoom out"
            onClick={() =>
              graph.current?.zoom(
                graph.current.zoom() / 1.2
              )
            }
          >
            <Minus size={17} />
          </button>

          <button
            className="icon-button"
            title="Fit graph"
            onClick={() => graph.current?.fit(undefined, 50)}
          >
            <Maximize size={17} />
          </button>
        </div>
      </div>

      <div ref={container} className="graph-canvas" />

      {!edges.length && (
        <div className="graph-empty">
          Upload legal documents to construct
          your knowledge graph.
        </div>
      )}

      <div className="graph-legend">
        {Object.entries(colors).map(([type, color]) => (
          <span key={type}>
            <i style={{ background: color }} />
            {type.replaceAll("_", " ")}
          </span>
        ))}
      </div>

      {selected && (
        <div className="graph-details">
          <strong>{selected.label}</strong>
          <p>{selected.type}</p>

          {selected.evidence && (
            <>
              <p>{selected.evidence.text}</p>
              <small>
                {selected.evidence.name} · Page{" "}
                {selected.evidence.page}
              </small>
            </>
          )}
        </div>
      )}
    </div>
  );
}