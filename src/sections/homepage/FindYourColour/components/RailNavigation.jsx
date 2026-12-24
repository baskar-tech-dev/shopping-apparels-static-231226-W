import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export function RailNavigation({ onPrev, onNext }) {
  return (
    <div className="inline-flex items-center gap-2">
      <button
        type="button"
        onClick={onPrev}
        className="w-9 h-9 rounded-full bg-white border border-[#E4E7EC] hover:border-[#6B35DB] hover:text-[#6B35DB] text-[#101426] flex items-center justify-center transition-colors shadow-2xs"
        aria-label="Previous garment on rail"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>
      <button
        type="button"
        onClick={onNext}
        className="w-9 h-9 rounded-full bg-white border border-[#E4E7EC] hover:border-[#6B35DB] hover:text-[#6B35DB] text-[#101426] flex items-center justify-center transition-colors shadow-2xs"
        aria-label="Next garment on rail"
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}
