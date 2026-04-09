import { useState, useCallback } from 'react';
import type { DateRange } from '../types/calendar.types';
import { isSameDay } from 'date-fns';
export const useDateRange = () => {
  const [range, setRange] = useState<DateRange>({ start: null, end: null });
  const [isDragging, setIsDragging] = useState(false);
  const [hoverDate, setHoverDate] = useState<Date | null>(null);
  const handleDateClick = useCallback((date: Date) => {
    setRange(prev => {
      if (!prev.start || (prev.start && prev.end)) {
        return { start: date, end: null };
      }
      
      if (isSameDay(date, prev.start)) {
        return { start: null, end: null };
      }
      
      if (date < prev.start) {
        return { start: date, end: prev.start };
      }
      
      return { ...prev, end: date };
    });
  }, []);

  const handleMouseDown = useCallback((date: Date) => {
    setIsDragging(true);
    setRange({ start: date, end: null });
  }, []);

  const handleMouseEnter = useCallback((date: Date) => {
    if (isDragging) {
      setRange(prev => ({
        start: prev.start,
        end: date
      }));
    }
    setHoverDate(date);
  }, [isDragging]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  return { 
    range, 
    isDragging, 
    hoverDate, 
    handleDateClick, 
    handleMouseDown, 
    handleMouseEnter, 
    handleMouseUp 
  };
};

