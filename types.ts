
export type Taluk = 'Mysuru' | 'Hunsur' | 'Nanjangud' | 'T.Narsipura' | 'Piriyapatna' | 'K.R.Nagara';

export interface Village {
  id: string;
  name: string;
  taluk: Taluk;
  lat: number;
  lng: number;
  riskLevel: 'low' | 'medium' | 'high';
}

export interface Farmer {
  id: string;
  name: string;
  phone: string;
  village_id: string;
  village_name: string;
  taluk: Taluk;
  acreage: number;
  join_date: string;
  status: 'active' | 'inactive';
}

export type BatchStatus = 'chawki' | 'molting' | 'late_age' | 'spinning' | 'harvested';

export interface Batch {
  id: string;
  farmer_id: string;
  farmer_name: string;
  start_day: string;
  species: 'CSR2' | 'Pure Mysore' | 'Bivoltine Hybrid';
  status: BatchStatus;
  current_day: number;
  health_score: number; // 0-100
}

export interface Advisory {
  id: string;
  batch_id: string;
  type: 'climate' | 'disease' | 'market' | 'hygiene';
  message: string;
  message_kn: string; // Kannada version
  sent_at: string;
  status: 'delivered' | 'failed' | 'pending';
}

export interface MarketPrice {
  id: string;
  market: string;
  price_kg: number;
  trend: 'up' | 'down' | 'stable';
  date: string;
}

export type AppView = 'dashboard' | 'farmers' | 'batches' | 'advisories' | 'market';

// --- Story Journey App Types ---

/**
 * App state for the story journey flow
 */
export enum AppState {
  IDLE = 0,
  PLANNING = 1,
  ROUTE_FOUND = 2,
  ROUTE_CONFIRMED = 3,
  GENERATING_STORY = 4,
  STORY_READY = 5,
  PLAYING = 6
}

/**
 * Narrative styles for the story generation
 */
export type StoryStyle = 'NOIR' | 'CHILDREN' | 'HISTORICAL' | 'FANTASY';

/**
 * Details about the calculated route
 */
export interface RouteDetails {
  startAddress: string;
  endAddress: string;
  distance: string;
  duration: string;
  durationSeconds: number;
  travelMode: 'WALKING' | 'DRIVING';
  voiceName: string;
  storyStyle: StoryStyle;
}

/**
 * A single segment of the generated story
 */
export interface StorySegment {
  index: number;
  text: string;
  audioBuffer: AudioBuffer | null;
}

/**
 * The complete audio story object
 */
export interface AudioStory {
  segments: StorySegment[];
  totalSegmentsEstimate: number;
}
