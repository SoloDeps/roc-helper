import dagre from "dagre";
import type { Node, Edge } from "@xyflow/react";

export interface TechNode {
  id: string;
  name: string;
  column: number;
  required?: string[];
  costs: {
    research_points?: number;
    coins?: number;
    food?: number;
    goods?: Array<{ resource: string; amount: number }>;
  };
  allied?: string;
  hidden?: boolean;
}

export function buildGraphData(technos: TechNode[]): {
  nodes: Node[];
  edges: Edge[];
} {
  const nodes: Node[] = technos.map((techno) => ({
    id: techno.id,
    type: "custom",
    position: { x: 0, y: 0 },
    data: {
      name: techno.name,
      costs: techno.costs,
      allied: techno.allied,
      hidden: techno.hidden,
    },
  }));

  const edges: Edge[] = [];
  technos.forEach((techno) => {
    if (techno.required?.length) {
      techno.required.forEach((reqId) => {
        edges.push({
          id: `${reqId}-${techno.id}`,
          source: reqId,
          target: techno.id,
          type: "smoothstep",
          animated: false,
        });
      });
    }
  });

  return { nodes, edges };
}

export function layoutGraph(
  nodes: Node[],
  edges: Edge[],
  direction: "LR" | "TB" = "LR",
  technos?: TechNode[],
): Node[] {
  const NODE_WIDTH = 180;
  const NODE_HEIGHT = 50;
  const NODESEP = 10; // vertical gap between nodes in same column
  const RANKSEP = 80; // horizontal gap between columns

  // Build column map from techno data if available
  const columnMap = new Map<string, number>();
  if (technos) {
    technos.forEach((t) => columnMap.set(t.id, t.column));
  }

  // --- Group nodes by column ---
  const columnGroups = new Map<number, string[]>(); // column → node ids
  nodes.forEach((node) => {
    const col = columnMap.get(node.id) ?? 0;
    if (!columnGroups.has(col)) columnGroups.set(col, []);
    columnGroups.get(col)!.push(node.id);
  });

  // Sort columns
  const sortedColumns = Array.from(columnGroups.keys()).sort((a, b) => a - b);

  // Map column index → X position (use sorted index for clean spacing)
  const columnToX = new Map<number, number>();
  sortedColumns.forEach((col, i) => {
    columnToX.set(col, i * (NODE_WIDTH + RANKSEP));
  });

  // --- Use dagre only to get a good vertical ordering within each column ---
  const dagreGraph = new dagre.graphlib.Graph();
  dagreGraph.setDefaultEdgeLabel(() => ({}));
  dagreGraph.setGraph({
    rankdir: direction,
    nodesep: NODESEP,
    ranksep: RANKSEP,
    edgesep: 10,
  });
  nodes.forEach((node) => {
    dagreGraph.setNode(node.id, { width: NODE_WIDTH, height: NODE_HEIGHT });
  });
  edges.forEach((edge) => {
    dagreGraph.setEdge(edge.source, edge.target);
  });
  dagre.layout(dagreGraph);

  // --- For each column, center nodes vertically, sorted by dagre Y order ---
  const positions = new Map<string, { x: number; y: number }>();

  sortedColumns.forEach((col) => {
    const ids = columnGroups.get(col)!;
    const x = columnToX.get(col)!;

    // Sort by dagre Y to preserve a clean top→bottom order within the column
    const sorted = [...ids].sort((a, b) => {
      return dagreGraph.node(a).y - dagreGraph.node(b).y;
    });

    const totalHeight =
      sorted.length * NODE_HEIGHT + (sorted.length - 1) * NODESEP;
    const startY = -totalHeight / 2;

    sorted.forEach((id, i) => {
      positions.set(id, {
        x,
        y: startY + i * (NODE_HEIGHT + NODESEP),
      });
    });
  });

  return nodes.map((node) => ({
    ...node,
    position: positions.get(node.id) ?? { x: 0, y: 0 },
  }));
}

// Vertical variant: column → Y axis (inverted: col 0 at bottom), nodes within a column spread on X axis
export function layoutGraphVertical(
  nodes: Node[],
  edges: Edge[],
  technos?: TechNode[],
): Node[] {
  const NODE_WIDTH = 200;
  const NODE_HEIGHT = 52;
  const NODESEP = 20; // horizontal gap between nodes in same row
  const RANKSEP = 80; // vertical gap between rows (columns)

  const columnMap = new Map<string, number>();
  if (technos) {
    technos.forEach((t) => columnMap.set(t.id, t.column));
  }

  // Group nodes by column (= row in vertical layout)
  const columnGroups = new Map<number, string[]>();
  nodes.forEach((node) => {
    const col = columnMap.get(node.id) ?? 0;
    if (!columnGroups.has(col)) columnGroups.set(col, []);
    columnGroups.get(col)!.push(node.id);
  });

  const sortedColumns = Array.from(columnGroups.keys()).sort((a, b) => a - b);
  const maxColIndex = sortedColumns.length - 1;

  // Map column index → Y position (inverted: col 0 at bottom)
  const columnToY = new Map<number, number>();
  sortedColumns.forEach((col, i) => {
    columnToY.set(col, (maxColIndex - i) * (NODE_HEIGHT + RANKSEP));
  });

  // Use dagre to get a clean horizontal ordering within each row
  const dagreGraph = new dagre.graphlib.Graph();
  dagreGraph.setDefaultEdgeLabel(() => ({}));
  dagreGraph.setGraph({
    rankdir: "TB",
    nodesep: NODESEP,
    ranksep: RANKSEP,
    edgesep: 10,
  });
  nodes.forEach((node) => {
    dagreGraph.setNode(node.id, { width: NODE_WIDTH, height: NODE_HEIGHT });
  });
  edges.forEach((edge) => {
    dagreGraph.setEdge(edge.source, edge.target);
  });
  dagre.layout(dagreGraph);

  const positions = new Map<string, { x: number; y: number }>();

  sortedColumns.forEach((col) => {
    const ids = columnGroups.get(col)!;
    const y = columnToY.get(col)!;

    // Sort by dagre X to preserve clean left→right order within the row
    const sorted = [...ids].sort((a, b) => {
      return dagreGraph.node(a).x - dagreGraph.node(b).x;
    });

    const totalWidth =
      sorted.length * NODE_WIDTH + (sorted.length - 1) * NODESEP;
    const startX = -totalWidth / 2;

    sorted.forEach((id, i) => {
      positions.set(id, {
        x: startX + i * (NODE_WIDTH + NODESEP),
        y,
      });
    });
  });

  return nodes.map((node) => ({
    ...node,
    position: positions.get(node.id) ?? { x: 0, y: 0 },
  }));
}

const DETOUR_MARGIN = 20; // gap between a skipped node and the detouring edge

/**
 * Edges of the vertical layout that skip at least one row, mapped to the X at
 * which they must run to clear the nodes in between. Drawn straight, such an
 * edge would cross the skipped node and overlap that node's own edge. They run
 * on the left: the details panel covers the right side of the tree.
 */
export function getDetours(
  nodes: Node[],
  edges: Edge[],
): Map<string, number> {
  const byId = new Map(nodes.map((n) => [n.id, n.position]));
  const detours = new Map<string, number>();

  for (const edge of edges) {
    const source = byId.get(edge.source);
    const target = byId.get(edge.target);
    if (!source || !target) continue;
    const top = Math.min(source.y, target.y);
    const bottom = Math.max(source.y, target.y);
    const skipped = nodes.filter(
      ({ position: { y } }) => y > top && y < bottom,
    );
    if (skipped.length === 0) continue;
    const left = Math.min(...skipped.map((n) => n.position.x));
    detours.set(edge.id, left - DETOUR_MARGIN);
  }

  return detours;
}

/**
 * Bottom-to-top path running along `detourX`, left of both ends, with rounded
 * corners. `turn` is the vertical distance from each end to its horizontal
 * segment: half the row gap, so that it lines up with the regular edges' bends.
 */
export function getDetourPath(
  source: { x: number; y: number },
  target: { x: number; y: number },
  detourX: number,
  turn = 40,
  radius = 5,
): string {
  const lowY = source.y - turn;
  const highY = target.y + turn;
  return [
    `M ${source.x},${source.y}`,
    `L ${source.x},${lowY + radius}`,
    `Q ${source.x},${lowY} ${source.x - radius},${lowY}`,
    `L ${detourX + radius},${lowY}`,
    `Q ${detourX},${lowY} ${detourX},${lowY - radius}`,
    `L ${detourX},${highY + radius}`,
    `Q ${detourX},${highY} ${detourX + radius},${highY}`,
    `L ${target.x - radius},${highY}`,
    `Q ${target.x},${highY} ${target.x},${highY - radius}`,
    `L ${target.x},${target.y}`,
  ].join(" ");
}
