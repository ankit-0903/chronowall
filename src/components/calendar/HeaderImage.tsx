'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { format } from 'date-fns';

interface HeaderImageProps {
  currentDate: Date;
}

const photoMap = [
  { url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b', alt: 'Alpine Winter' },
  { url: 'https://images.unsplash.com/photo-1472396961693-142e6e269027', alt: 'Misty Mountains' },
  { url: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470', alt: 'Lakeside Spring' },
  { url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e', alt: 'Forest Path' },
  { url: 'https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f', alt: 'Blooming Meadow' },
  { url: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0', alt: 'Summer Coast' },
  { url: 'https://images.unsplash.com/photo-1473580044384-7ba9967e16a0', alt: 'Desert Sunlight' },
  { url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef', alt: 'Golden Fields' },
  { url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb', alt: 'Autumn River' },
  { url: 'https://images.unsplash.com/photo-1434725039720-abb260032913', alt: 'Canyon View' },
  { url: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e', alt: 'Quiet Lakes' },
  { url: 'https://images.unsplash.com/photo-1448375240586-882707db888b', alt: 'Deep Woods' }
];

const HeaderImage: React.FC<HeaderImageProps> = ({ currentDate }) => {
  const monthIdx = currentDate.getMonth();

  return (
    <div className="relative w-full h-[180px] md:h-[220px] bg-bg-muted flex items-center justify-center overflow-hidden group">
      <div className="absolute inset-0 bg-[#020617]">
        <AnimatePresence mode="wait">
          <motion.img 
            key={monthIdx}
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            src={`${photoMap[monthIdx].url}?auto=format&fit=crop&q=80&w=2000`}
            alt={photoMap[monthIdx].alt}
            className="w-full h-full object-cover opacity-40 mix-blend-luminosity scale-105 transition-all duration-700 group-hover:opacity-100 group-hover:mix-blend-normal group-hover:scale-100"
          />
        </AnimatePresence>
        
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#020617] via-[#020617]/40 to-transparent transition-opacity duration-700 group-hover:opacity-60"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#020617]/50 via-transparent to-[#020617]/50"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center text-center px-6 transition-transform duration-500 group-hover:scale-95">
        <div className="flex items-center gap-6 mb-2">
          <h1 className="text-4xl md:text-6xl font-black text-white tracking-[0.1em] uppercase select-none drop-shadow-2xl">
            {format(currentDate, 'MMMM')}
          </h1>
          <div className="w-[1px] h-12 md:h-16 bg-white/30 backdrop-blur-sm"></div>
          <h1 className="text-4xl md:text-6xl font-thin text-white/60 tracking-widest uppercase select-none font-serif italic drop-shadow-xl">
            {format(currentDate, 'yyyy')}
          </h1>
        </div>
        
        <div className="inline-flex items-center gap-3 py-1.5 px-4 rounded-full bg-white/5 border border-white/10 backdrop-blur-md transition-all duration-500 group-hover:bg-white/20 group-hover:border-white/30">
          <div className="w-1 h-1 rounded-full bg-primary animate-pulse"></div>
          <span className="text-[10px] font-bold text-white/70 uppercase tracking-[0.4em] select-none">
            Annual Horizon
          </span>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-px bg-white/10"></div>
    </div>
  );
};

export default HeaderImage;
