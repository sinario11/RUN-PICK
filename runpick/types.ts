
export interface Coordinate {
  lat: number;
  lng: number;
}

export type RunMode = 'SOLO' | 'VERSUS_ME' | 'VERSUS_STARS';

export interface GhostRunner {
  id: string;
  label: string; // 'PB', 'REC 1', etc.
  position: Coordinate;
  progress: number;
  color: string;
}

export interface Course {
  id: string;
  name: string;
  distance: number; 
  geometry: Coordinate[];
  poiSummary?: {
    crosswalks: number;
    toilets: number;
    cctv: number;
    drinkingWater: number;
  };
  score?: number;
  type: 'scenic' | 'main_road' | 'random' | 'famous' | 'custom';
  insight?: string;
  realPois?: Array<{ lat: number, lng: number, type: 'toilet' | 'cctv' | 'water' }>;
}

export interface RunSession {
  startTime: number;
  elapsedTime: number; 
  distance: number; 
  calories: number;
  avgPace: string;
  path: Coordinate[];
  mode: RunMode;
  targetPace?: number;
}

export interface StarRunner {
  id: string;
  name: string;
  shortName: string; // 'V', 'JIHYO'
  category: 'Athlete' | 'Idol';
  pace: number;
  speed: number;
  image: string;
}
