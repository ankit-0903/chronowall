'use client';

import React from 'react';
import { motion } from 'framer-motion';
import HeaderImage from './HeaderImage';
import MonthHeader from './MonthHeader';
import CalendarGrid from './CalendarGrid';
import NotesPanel from './NotesPanel';
import { useCalendar } from '../../hooks/useCalendar';
import { useDateRange } from '../../hooks/useDateRange';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import type { CalendarNotes } from '../../types/calendar.types';
import { getNoteKey } from '../../utils/dateUtils';
import { format } from 'date-fns';

const CalendarContainer: React.FC = () => {
  const { currentDate, days, isFlipping, nextMonth, prevMonth, goToToday } = useCalendar();
  const { 
    range, isDragging, hoverDate, handleDateClick, 
    handleMouseDown, handleMouseEnter, handleMouseUp
  } = useDateRange();
  
  const [notes, setNotes] = useLocalStorage<CalendarNotes>('executive-notes-v5', {});
  
  const updateNote = React.useCallback((val: string) => {
    const key = getNoteKey(currentDate, range);
    setNotes(prev => ({ ...prev, [key]: val }));
  }, [currentDate, range, setNotes]);

  return (
    <div className="min-h-screen py-4 md:py-10 px-2 sm:px-6 flex flex-col items-center justify-center transition-colors duration-500 bg-bg-primary dark:bg-bg-primary">
      <div className="flex flex-col items-center mb-6 md:mb-8 opacity-40 dark:opacity-60 floating-hardware scale-75 select-none">
        <div className="w-[1.5px] h-16 bg-slate-300 dark:bg-slate-500 shadow-sm"></div>
        <div className="w-4 h-4 border-2 border-slate-300 dark:border-slate-500 rounded-full -mt-2 bg-white dark:bg-slate-900 shadow-inner"></div>
      </div>

      <motion.div 
        initial={{ rotateX: 0 }}
        animate={{ 
          rotateX: isFlipping ? -10 : 0,
          scale: isFlipping ? 0.99 : 1,
          y: isFlipping ? -10 : 0
        }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className={`
          w-full max-w-6xl bg-bg-secondary dark:bg-bg-secondary rounded-2xl md:rounded-[32px] shadow-premium overflow-hidden flex flex-col transition-all duration-700 calendar-page relative border border-border dark:border-border-light
          ${isFlipping ? 'flipping cursor-wait' : 'opacity-100 translate-y-0'}
        `}
      >
        <div className="w-full relative overflow-hidden border-b border-border dark:border-border-light">
          <HeaderImage currentDate={currentDate} />
        </div>

        <div className="flex flex-col md:flex-row flex-grow">
          <div className="md:w-1/3 flex flex-col relative overflow-hidden border-b md:border-b-0 md:border-r border-border dark:border-border-light bg-[#fdfdfd] dark:bg-bg-primary">
            <NotesPanel 
              currentDate={currentDate}
              range={range}
              notes={notes}
              onNoteChange={updateNote}
            />
          </div>

          <div className="md:w-2/3 p-4 md:p-10 lg:p-14 bg-bg-secondary dark:bg-bg-secondary flex flex-col paper-grain relative">
            <MonthHeader 
              onPrev={prevMonth} 
              onNext={nextMonth}
              onToToday={goToToday}
            />

            <CalendarGrid 
              days={days}
              range={range}
              notes={notes}
              isDragging={isDragging}
              hoverDate={hoverDate}
              onDateClick={handleDateClick}
              onMouseDown={handleMouseDown}
              onMouseEnter={handleMouseEnter}
              onMouseUp={handleMouseUp}
              monthKey={format(currentDate, 'yyyy-MM')}
            />
          </div>
        </div>
      </motion.div>
      
      <p className="mt-8 md:mt-12 text-[9px] md:text-[10px] font-black text-text-muted/40 tracking-[0.4em] uppercase text-center w-full select-none">
        {`CHRONOWALL \u00B7 INTERNAL REGISTRY`}
      </p>
    </div>
  );
};

export default CalendarContainer;
