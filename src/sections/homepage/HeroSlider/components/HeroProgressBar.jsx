import React from 'react';
import { HERO_AUTOPLAY_MS } from '../heroSlides.config';

export function HeroProgressBar({
  slides,
  activeIndex,
  isPaused,
  isDarkSlide,
  onSelectSlide,
}) {
  return (
    <div
      className="flex items-center gap-2 sm:gap-3 w-full max-w-md"
      role="tablist"
      aria-label="Hero campaign slides"
    >
      {slides.map((slide, idx) => {
        const isActive = idx === activeIndex;
        const isCompleted = idx < activeIndex;

        return (
          <button
            key={slide.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-label={`Go to slide ${idx + 1}: ${slide.headline}`}
            onClick={() => onSelectSlide(idx)}
            className="group flex-1 py-2 text-left focus:outline-none"
          >
            <div className="flex items-center justify-between mb-1">
              <span
                className={`font-mono-spec text-[10px] font-bold transition-colors ${
                  isActive
                    ? isDarkSlide
                      ? 'text-[#00C6F7]'
                      : 'text-[#6B35DB]'
                    : isDarkSlide
                    ? 'text-white/50 group-hover:text-white/85'
                    : 'text-[#667085] group-hover:text-[#101426]'
                }`}
              >
                {slide.indexLabel}
              </span>
            </div>

            <div
              className={`h-[3px] w-full rounded-full overflow-hidden ${
                isDarkSlide ? 'bg-white/20' : 'bg-[#101426]/15'
              }`}
            >
              {isActive ? (
                <div
                  key={`${slide.id}-${activeIndex}`}
                  style={{ '--slide-duration': `${HERO_AUTOPLAY_MS}ms` }}
                  className={`cn-progress-fill h-full w-full rounded-full bg-gradient-brand ${
                    isPaused ? 'is-paused' : ''
                  }`}
                />
              ) : (
                <div
                  className={`h-full rounded-full transition-all ${
                    isCompleted
                      ? 'w-full bg-[#6B35DB]'
                      : 'w-0'
                  }`}
                />
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
}
