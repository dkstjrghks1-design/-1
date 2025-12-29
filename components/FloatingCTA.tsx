
import React from 'react';

const FloatingCTA: React.FC = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-[60] md:hidden p-4 bg-gradient-to-t from-black via-black/80 to-transparent">
      <a 
        href="tel:010-2247-5576" 
        className="gold-bg text-black font-black py-4 rounded-xl flex items-center justify-center gap-3 shadow-2xl active:scale-95 transition-transform w-full text-lg"
      >
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/></svg>
        실시간 전화 예약 (춘봉부장)
      </a>
    </div>
  );
};

export default FloatingCTA;
