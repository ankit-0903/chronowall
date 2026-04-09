'use client';

import React from 'react';
import { Calendar, ChevronLeft, ChevronRight, Moon, Sun } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

interface MonthHeaderProps {
  onPrev: () => void;
  onNext: () => void;
  onToToday: () => void;
}

const MonthHeader: React.FC<MonthHeaderProps> = ({
  onPrev, onNext, onToToday
}) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="flex flex-row justify-between items-center mb-8 pb-4 border-b-2 border-border transition-all duration-300">
      <div>
        <h3 className="text-xl sm:text-2xl font-black text-text-primary tracking-tight uppercase">Chronowall</h3>
        <div className="flex items-center gap-2 mt-1">
          <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
          <span className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em]">Internal Registry</span>
        </div>
      </div>
      <div className="flex items-center gap-2 sm:gap-4 p-1.5 rounded-2xl bg-bg-muted/50 border border-border/10 backdrop-blur-sm">
        <button 
          onClick={onToToday}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-bg-secondary border border-border/40 text-[11px] font-black text-text-primary uppercase tracking-wider hover:bg-white dark:hover:bg-bg-muted transition-all shadow-sm active:scale-95"
        >
          <Calendar size={14} className="text-primary" />
          Today
        </button>
        <div className="flex items-center gap-1.5 px-1 md:px-2 border-x border-border/20">
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-xl text-text-secondary hover:bg-bg-secondary hover:text-primary transition-all"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
        <div className="flex items-center gap-1.5">
          <button 
            onClick={onPrev}
            className="p-2 rounded-xl text-text-secondary hover:bg-bg-secondary hover:text-primary transition-all"
          >
            <ChevronLeft size={20} />
          </button>
          <button 
            onClick={onNext}
            className="p-2 rounded-xl text-text-secondary hover:bg-bg-secondary hover:text-primary transition-all"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};



export default MonthHeader;
