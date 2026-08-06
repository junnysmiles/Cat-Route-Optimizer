import type { Node, Edge, Cat } from '@/types/cat-route';

// Initial Graph Data

export const NODES: Record<string, Node> = {
  'Home Base': { x: 80, y: 350, label: '🏡 Home Base' },
  'Main Street': { x: 220, y: 350, label: '🛣️ Main St' },
  'Park Entry': { x: 120, y: 180, label: '🌲 Park Entry' },
  'Alley A': { x: 300, y: 180, label: '🐾 Alley A' },
  'Bakery Porch': { x: 450, y: 350, label: '🧁 Bakery Porch' },
  'Community Garden': { x: 520, y: 130, label: '🌻 Garden' },
};

export const EDGES: Edge[] = [
  { from: 'Home Base', to: 'Park Entry', weight: 150 },
  { from: 'Home Base', to: 'Main Street', weight: 100 },
  { from: 'Main Street', to: 'Alley A', weight: 50 },
  { from: 'Park Entry', to: 'Alley A', weight: 80 },
  { from: 'Alley A', to: 'Community Garden', weight: 200 },
  { from: 'Main Street', to: 'Bakery Porch', weight: 120 },
  { from: 'Bakery Porch', to: 'Community Garden', weight: 90 },
];

export const INITIAL_CATS: Cat[] = [
  { id: '1', name: 'Whiskers', location: 'Community Garden', urgency: 1, details: 'Insulin Shot' },
  { id: '2', name: 'Mitten', location: 'Alley A', urgency: 3, details: 'Stray Checkup' },
  { id: '3', name: 'Barnaby', location: 'Bakery Porch', urgency: 5, details: 'Friendly Treat' },
];