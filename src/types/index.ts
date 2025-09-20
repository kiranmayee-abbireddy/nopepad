export interface NopeEntry {
  id: string;
  text: string;
  date: string;
  timestamp: number;
  emoji?: string;
  tag?: string;
  intensity?: 'low' | 'medium' | 'high';
  completed?: boolean; // New field to track if the "no" was successfully maintained
}

export interface DailyEntries {
  [date: string]: NopeEntry[];
}

export interface AppSettings {
  darkMode: boolean;
  focusMode: boolean;
}