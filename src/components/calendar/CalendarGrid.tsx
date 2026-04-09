'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { CalendarDay, DateRange, CalendarNotes } from '../../types/calendar.types';
import { getDaySelectionState } from '../../utils/dateUtils';
import DayCell from './DayCell';

interface CalendarGridProps {
  days: CalendarDay[];
  range: DateRange;
  notes: CalendarNotes;
  isDragging: boolean;
  hoverDate: Date | null;
  onDateClick: (date: Date) => void;
  onMouseDown: (date: Date) => void;
  onMouseEnter: (date: Date) => void;
  onMouseUp: () => void;
  monthKey: string;
}

const CalendarGrid: React.FC<CalendarGridProps> = ({ 
  days, range, notes, isDragging, hoverDate, 
  onDateClick, onMouseDown, onMouseEnter, onMouseUp, 
  monthKey 
}) => {
  return (
    <div 
      className={`flex-grow select-none ${isDragging ? 'cursor-grabbing' : ''}`} 
      onMouseUp={onMouseUp} 
      onMouseLeave={onMouseUp}
    >
      <div className="grid grid-cols-7 mb-4 md:mb-10 px-1 sm:px-2 border-b-2 border-border pb-2 md:pb-4">
        {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map(day => (
          <div key={day} className="text-[9px] sm:text-[13px] font-black text-text-primary text-center tracking-[0.2em] sm:tracking-[0.4em] uppercase opacity-80 hover:opacity-100 transition-opacity cursor-default">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-y-2">
        <AnimatePresence mode="wait">
          <motion.div 
            key={monthKey}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="contents"
          >
            {days.map((cell) => (
              <DayCell 
                key={cell.key}
                cell={cell}
                state={getDaySelectionState(cell.date, range)}
                hasNote={!!notes[`D-${cell.date.getTime()}`] || !!notes[`R-${range.start?.getTime()}-${range.end?.getTime()}`]}
                isHovered={hoverDate?.getTime() === cell.date.getTime()}
                onClick={() => onDateClick(cell.date)}
                onMouseDown={() => onMouseDown(cell.date)}
                onMouseEnter={() => onMouseEnter(cell.date)}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};


export default CalendarGrid;
