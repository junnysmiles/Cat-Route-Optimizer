import type { Node, Edge, Cat, ActiveEdge } from '@/types/cat-route';

interface DrawMapParams {
  canvas: HTMLCanvasElement | null;
  nodes: Record<string, Node>;
  edges: Edge[];
  cats: Cat[];
  highlightEdges?: ActiveEdge[];
}

export function drawMap({ canvas, nodes, edges, cats, highlightEdges = [] }: DrawMapParams): void {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw Edges (Paths)
  edges.forEach((edge) => {
    const n1 = nodes[edge.from];
    const n2 = nodes[edge.to];
    if (!n1 || !n2) return;

    const isHighlighted = highlightEdges.some(
      (h) => (h.from === edge.from && h.to === edge.to) || (h.from === edge.to && h.to === edge.from)
    );

    ctx.beginPath();
    ctx.moveTo(n1.x, n1.y);
    ctx.lineTo(n2.x, n2.y);
    ctx.lineWidth = isHighlighted ? 5 : 2;
    ctx.strokeStyle = isHighlighted ? '#48bb78' : '#cbd5e0';
    ctx.stroke();

    // Draw Weights
    const midX = (n1.x + n2.x) / 2;
    const midY = (n1.y + n2.y) / 2;
    ctx.fillStyle = '#718096';
    ctx.font = '12px sans-serif';
    ctx.fillText(`${edge.weight}m`, midX - 10, midY - 5);
  });

  // Draw Nodes (Locations)
  Object.keys(nodes).forEach((key) => {
    const n = nodes[key];
    ctx.beginPath();
    ctx.arc(n.x, n.y, 18, 0, 2 * Math.PI);
    ctx.fillStyle = key === 'Home Base' ? '#4299e1' : '#ffffff';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#2b6cb0';
    ctx.stroke();

    ctx.fillStyle = '#2d3748';
    ctx.font = 'bold 12px sans-serif';
    ctx.fillText(n.label, n.x - 30, n.y + 35);
  });

  // Draw Cats
  cats.forEach((cat) => {
    const loc = nodes[cat.location];
    if (loc) {
      ctx.font = '18px sans-serif';
      ctx.fillText('🐱', loc.x - 10, loc.y - 22);
    }
  });
}