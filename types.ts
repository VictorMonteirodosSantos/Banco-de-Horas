
export interface TimeEntry {
  id: string;
  date: string;
  hours: number;
  description: string;
}

export interface Goals {
  weekly: number;
  monthly: number;
}

export interface AppState {
  entries: TimeEntry[];
  goals: Goals;
}
