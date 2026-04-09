'use client';

import React from 'react';
import { PencilLine } from 'lucide-react';
import { format } from 'date-fns';
import { motion } from 'framer-motion';
import type { DateRange, CalendarNotes } from '../../types/calendar.types';

interface NotesPanelProps {
  range: DateRange;
  notes: CalendarNotes;
  onNoteChange: (val: string) => void;
  currentDate: Date;
}

const NotesPanel: React.FC<NotesPanelProps> = ({ range, notes, onNoteChange, currentDate }) => {
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const noteKey = range.start && range.end
    ? `R-${range.start.getTime()}-${range.end.getTime()}`
    : range.start ? `D-${range.start.getTime()}`
      : `M-${currentDate.getFullYear()}-${currentDate.getMonth()}`;

  const currentNote = notes[noteKey] || '';
  const [localNote, setLocalNote] = React.useState(currentNote);

  // Sync local buffer when context changes (date/range/month)
  React.useEffect(() => {
    setLocalNote(currentNote);
  }, [currentNote]);

  // Debounced sync to global state
  React.useEffect(() => {
    const timer = setTimeout(() => {
      if (localNote !== currentNote) {
        onNoteChange(localNote);
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [localNote, currentNote, onNoteChange]);

  if (!mounted) return (
    <div className="flex-grow flex flex-col p-6 sm:p-10 bg-bg-secondary dark:bg-bg-secondary border-r border-border-light animate-pulse">
      <div className="w-12 h-12 bg-bg-muted rounded-2xl mb-8"></div>
      <div className="w-2/3 h-8 bg-bg-muted rounded-lg mb-4"></div>
      <div className="w-full h-44 bg-bg-muted rounded-2xl"></div>
    </div>
  );

  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex-grow flex flex-col p-4 md:p-8 bg-bg-secondary dark:bg-bg-secondary relative group/notes overflow-y-auto font-heading"
    >
      <div className="flex items-center gap-4 mb-8">
        <div className="p-3 rounded-2xl bg-primary text-white shadow-xl shadow-primary/20">
          <PencilLine size={18} strokeWidth={2.5} />
        </div>
        <div className="flex items-center gap-3 text-[10px] font-bold text-text-muted tracking-tight">
          <span className="whitespace-nowrap">Upcoming Events: 7</span>
          <div className="w-[1px] h-3 bg-border"></div>
          <span className="whitespace-nowrap">Key Deadlines: 2</span>
        </div>
      </div>

      <div className="mb-10">
        <h4 className="text-[14px] font-black text-text-primary tracking-tight leading-none mb-1">
          Contextual Overview
        </h4>
        <p className="text-2xl font-black text-text-primary tracking-tighter">
          {format(currentDate, 'MMMM yyyy')}
        </p>
      </div>

      <div className="flex-grow flex flex-col bg-bg-secondary border border-border rounded-2xl overflow-hidden shadow-sm">
        <div className="px-4 py-3 border-b border-border bg-bg-muted/30">
          <h5 className="text-[11px] font-black text-text-secondary tracking-tight">Monthly Progress & Notes</h5>
        </div>
        
        <div className="flex-grow relative p-4 flex flex-col">
          <p className="text-[11px] font-medium text-text-muted leading-relaxed mb-4 italic opacity-70">
            Record key achievements, milestones, or notes for the month.
          </p>
          
          <div className="flex-grow relative">
            <textarea 
              value={localNote}
              onChange={(e) => setLocalNote(e.target.value)}
              placeholder="Add an entry..."
              className="w-full h-full bg-transparent border-none focus:ring-0 p-0 text-[13px] text-text-secondary placeholder:text-text-muted/40 resize-none ruled-paper leading-[2.05rem] font-medium"
            ></textarea>
          </div>
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between opacity-50">
        <p className="text-[10px] font-bold text-text-muted uppercase tracking-tight">Planning Ledger - Executive Edition</p>
      </div>

    </motion.div>
  );
};



export default NotesPanel;
