export type SelectionState = 'none' | 'start' | 'end' | 'between';

export interface CalendarDay {
  day: number;
  month: number;
  year: number;
  isCurrentMonth: boolean;
  date: Date;
  key: string;
}

export interface DateRange {
  start: Date | null;
  end: Date | null;
}

export interface CalendarNotes {
  [key: string]: string;
}
