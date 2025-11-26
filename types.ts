
export type Page = 'Scheduler' | 'First Aid' | 'Kick Counter' | 'Checklist' | 'Notes';

export interface Appointment {
  id: string;
  date: string;
  time: string;
  notes: string;
  createdAt: string;
}

export interface Symptom {
  name: string;
  suggestions: string[];
}

export interface ChecklistItem {
  id: number;
  text: string;
  checked: boolean;
}
