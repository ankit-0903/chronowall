'use client';

import React from 'react';
import { motion } from 'framer-motion';
import type { CalendarDay, SelectionState } from '../../types/calendar.types';

import { isToday } from 'date-fns';

interface DayCellProps {
  cell: CalendarDay;
  state: SelectionState;
  hasNote: boolean;
  isHovered: boolean;
  onClick: () => void;
  onMouseDown: () => void;
  onMouseEnter: () => void;
}

const DayCell: React.FC<DayCellProps> = ({
  cell, state, hasNote, isHovered, onClick, onMouseDown, onMouseEnter
}) => {
  const today = isToday(cell.date);

  return (
    <motion.div
      onMouseDown={onMouseDown}
      onMouseEnter={onMouseEnter}
      onClick={onClick}
      whileHover={{ scale: 1.1, zIndex: 40 }}
      whileTap={{ scale: 0.92 }}
      transition={{ type: "spring", stiffness: 450, damping: 25 }}
      className={`
        relative h-14 sm:h-16 flex items-center justify-center cursor-pointer group transition-all duration-300
        ${cell.isCurrentMonth ? 'text-text-primary' : 'text-text-muted opacity-20'}
        ${isHovered && !state ? 'bg-date-hover rounded-2xl' : ''}
      `}
    >
      {state === 'between' && (
        <div className="absolute inset-y-2.5 left-0 right-0 bg-date-range transition-colors z-0"></div>
      )}
      {state === 'start' && (
        <div className="absolute inset-y-2.5 left-1/2 right-0 bg-date-range z-0"></div>
      )}
      {state === 'end' && (
        <div className="absolute inset-y-2.5 left-0 right-1/2 bg-date-range z-0"></div>
      )}
      {(state === 'start' || state === 'end') && (
        <motion.div
          layoutId="selection-main"
          className="absolute w-12 h-12 bg-primary/10 rounded-full z-10 border border-primary/20"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
        />
      )}
      {today && (
        <div className={`
          absolute w-12 h-12 rounded-full z-10 flex items-center justify-center
          ${state ? 'bg-primary/20' : 'bg-bg-muted border border-border'}
        `}>
        </div>
      )}
      <span className={`
        relative z-20 font-black transition-colors duration-200 tracking-tighter
        ${today || state ? 'text-xl text-text-primary' : 'text-xl text-text-primary opacity-80'}
        ${!cell.isCurrentMonth ? 'opacity-40' : ''}
      `}>
        {cell.day}
      </span>
      {hasNote && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className={`
            absolute bottom-2 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full z-30
            ${(state === 'start' || state === 'end') ? 'bg-white shadow-none' : 'bg-primary shadow-[0_0_10px_rgba(79,70,229,0.8)] pulse-slow'}
          `}
        />
      )}
    </motion.div>
  );
};





export default DayCell;
