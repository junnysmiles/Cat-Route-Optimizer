// All the interfaces in TypeScript
export interface Node {
    x: number;
    y: number;
    label: string;
  }
  
  export interface Edge {
    from: string;
    to: string;
    weight: number;
  }
  
  export interface Cat {
    id: string;
    name: string;
    location: string;
    urgency: number;
    details: string;
  }
  
  export interface LogEntry {
    text: string;
    subtext?: string;
    distance?: number;
    highlight?: boolean;
    complete?: boolean;
  }
  
  export interface ActiveEdge {
    from: string;
    to: string;
  }