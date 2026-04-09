import { 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  eachDayOfInterval, 
  isSameMonth, 
  isSameDay, 
  isWithinInterval, 
} from 'date-fns';
import type { CalendarDay, SelectionState, DateRange } from '../types/calendar.types';

export const generateCalendarDays = (currentDate: Date): CalendarDay[] => {
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const calendarStart = startOfWeek(monthStart, { weekStartsOn: 1 }); // Monday start
  const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 1 });
  
  const days = eachDayOfInterval({ start: calendarStart, end: calendarEnd });
  
  return days.map(day => ({
    day: day.getDate(),
    month: day.getMonth(),
    year: day.getFullYear(),
    isCurrentMonth: isSameMonth(day, currentDate),
    date: day,
    key: day.getTime().toString()
  }));
};

export const getDaySelectionState = (date: Date, range: DateRange): SelectionState => {
  if (!range.start) return 'none';
  if (isSameDay(date, range.start)) return 'start';
  if (range.end && isSameDay(date, range.end)) return 'end';
  if (range.start && range.end && isWithinInterval(date, { start: range.start, end: range.end })) {
    return 'between';
  }
  return 'none';
};

export const getNoteKey = (currentDate: Date, range: DateRange): string => {
  if (range.start && range.end) return `R-${range.start.getTime()}-${range.end.getTime()}`;
  if (range.start) return `D-${range.start.getTime()}`;
  return `M-${currentDate.getFullYear()}-${currentDate.getMonth()}`;
};
