import type { Node, Edge } from '@/types/cat-route';

export interface DijkstraResult {
  distance: number;
  path: string[];
}

export function dijkstra(
  startKey: string,
  targetKey: string,
  nodes: Record<string, Node>,
  edges: Edge[]
): DijkstraResult {
  const distances: Record<string, number> = {};
  const previous: Record<string, string | null> = {};
  const unvisited = new Set(Object.keys(nodes));

  Object.keys(nodes).forEach((node) => {
    distances[node] = Infinity;
    previous[node] = null;
  });
  distances[startKey] = 0;

  // While Loop, This is the algorithm
  while (unvisited.size > 0) {
    const current = Array.from(unvisited).reduce((minNode, node) =>
      distances[node] < distances[minNode] ? node : minNode
    , Array.from(unvisited)[0]);

    if (distances[current] === Infinity || current === targetKey) break;

    unvisited.delete(current);

    edges.forEach((edge) => {
      let neighbor: string | null = null;
      if (edge.from === current) neighbor = edge.to;
      if (edge.to === current) neighbor = edge.from;

      if (neighbor && unvisited.has(neighbor)) {
        const alt = distances[current] + edge.weight;
        if (alt < distances[neighbor]) {
          distances[neighbor] = alt;
          previous[neighbor] = current;
        }
      }
    });
  }

  const path: string[] = [];
  let curr: string | null = targetKey;
  while (curr) {
    path.unshift(curr);
    curr = previous[curr];
  }

  return { distance: distances[targetKey], path };
}