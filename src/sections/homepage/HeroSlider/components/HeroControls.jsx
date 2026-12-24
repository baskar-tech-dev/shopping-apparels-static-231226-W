import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export function HeroControls({ onPrev, onNext, isDarkSlide }) {
  const btnClass = isDarkSlide
    ? 'bg-white/15 border-white/25 text-white hover:bg-white hover:text-[#101426]'
    : 'bg-white/90 border-[#E4E7EC] text-[#101426] hover:border-[#6B35DB] hover:text-[#6B35DB]';

  return (
    <div className="hidden md:flex items-center gap-2">
      <button
        type="button"
        onClick={onPrev}
        aria-label="Previous hero slide"
        className={`w-10 h-10 rounded-full border backdrop-blur-xs flex items-center justify-center transition-colors shadow-xs ${btnClass}`}
      >
        <ChevronLeft className="w-4 h-4" />
      </button>
      <button
        type="button"
        onClick={onNext}
        aria-label="Next hero slide"
        className={`w-10 h-10 rounded-full border backdrop-blur-xs flex items-center justify-center transition-colors shadow-xs ${btnClass}`}
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}
