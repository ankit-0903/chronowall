import { useState, useMemo, useCallback } from 'react';
import { addMonths, subMonths } from 'date-fns';
import { generateCalendarDays } from '../utils/dateUtils';
export const useCalendar = (initialDate = new Date()) => {
  const [currentDate, setCurrentDate] = useState(initialDate);
  const [isFlipping, setIsFlipping] = useState(false);
  const days = useMemo(() => generateCalendarDays(currentDate), [currentDate]);
  const nextMonth = useCallback(() => {
    setIsFlipping(true);
    setTimeout(() => {
      setCurrentDate(prev => addMonths(prev, 1));
      setIsFlipping(false);
    }, 400);
  }, []);
  const prevMonth = useCallback(() => {
    setIsFlipping(true);
    setTimeout(() => {
      setCurrentDate(prev => subMonths(prev, 1));
      setIsFlipping(false);
    }, 400);
  }, []);

  const goToToday = useCallback(() => {
    setIsFlipping(true);
    setTimeout(() => {
      setCurrentDate(new Date());
      setIsFlipping(false);
    }, 400);
  }, []);

  return { currentDate, days, isFlipping, nextMonth, prevMonth, goToToday };
};

