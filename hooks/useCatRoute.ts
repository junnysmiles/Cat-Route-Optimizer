import { useState, useEffect, useRef } from 'react';
import type { Cat, LogEntry, ActiveEdge } from '@/types/cat-route';
import { NODES, EDGES, INITIAL_CATS } from '@/data/graphData';
import { dijkstra } from '@/utils/dijkstra';
import { drawMap } from '@/utils/drawMap';

export function useCatRoute() {
  const [cats, setCats] = useState<Cat[]>(INITIAL_CATS);
  const [name, setName] = useState('');
  const [location, setLocation] = useState('Alley A');
  const [urgency, setUrgency] = useState(3);
  const [details, setDetails] = useState('');

  const [isSimulating, setIsSimulating] = useState(false);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [activeEdges, setActiveEdges] = useState<ActiveEdge[]>([]);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    drawMap({
      canvas: canvasRef.current,
      nodes: NODES,
      edges: EDGES,
      cats,
      highlightEdges: activeEdges,
    });
  }, [cats, activeEdges]);

  const handleAddCat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const newCat: Cat = {
      id: Date.now().toString(),
      name: name.trim(),
      location,
      urgency,
      details: details.trim() || 'General Care',
    };

    setCats((prev) => [...prev, newCat]);
    setName('');
    setDetails('');
  };

  const handleDeleteCat = (id: string) => {
    setCats((prev) => prev.filter((cat) => cat.id !== id));
  };

  const resetAll = () => {
    setCats(INITIAL_CATS);
    setLogs([]);
    setActiveEdges([]);
  };

  const runOptimization = async () => {
    if (cats.length === 0) return;
    setIsSimulating(true);
    setLogs([]);

    const sortedCats = [...cats].sort((a, b) => a.urgency - b.urgency);
    let currentPos = 'Home Base';
    let totalDistance = 0;

    for (const cat of sortedCats) {
      const res = dijkstra(currentPos, cat.location, NODES, EDGES);
      totalDistance += res.distance;

      const edgesToHighlight: ActiveEdge[] = [];
      for (let i = 0; i < res.path.length - 1; i++) {
        edgesToHighlight.push({ from: res.path[i], to: res.path[i + 1] });
      }

      setActiveEdges(edgesToHighlight);

      setLogs((prev) => [
        ...prev,
        {
          text: `➡️ Visiting ${cat.name} (${cat.details})`,
          subtext: `Path: ${res.path.join(' ➔ ')}`,
          distance: res.distance,
          highlight: true,
        },
      ]);

      currentPos = cat.location;
      await new Promise((r) => setTimeout(r, 2200));
    }

    setLogs((prev) => [
      ...prev,
      {
        text: `✅ Route Optimization Complete!`,
        subtext: `Total Distance Walked: ${totalDistance} meters`,
        complete: true,
      },
    ]);
    setIsSimulating(false);
  };

  return {
    // Form State
    name,
    setName,
    location,
    setLocation,
    urgency,
    setUrgency,
    details,
    setDetails,
    cats,
    catVisits: cats,
    isSimulating,
    logs,
    canvasRef,

    // Actions
    handleAddCat,
    handleDeleteCat,
    handleRemoveCat: handleDeleteCat, 
    runOptimization,
    runSimulation: runOptimization,
    resetAll,
  };
}