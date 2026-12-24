import React from 'react';
import { Check } from 'lucide-react';

export function ColourwaySelector({ variants = [], activeColorName, onSelectColor }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs">
        <span className="font-mono-spec uppercase tracking-wider text-[#667085]">
          Colourway
        </span>
        <span className="font-semibold text-[#101426]">{activeColorName}</span>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        {variants.map((v) => {
          const active = v.colorName === activeColorName;
          return (
            <button
              key={v.colorName}
              type="button"
              onClick={() => onSelectColor(v.colorName)}
              title={v.colorName}
              aria-label={`Select colour ${v.colorName}`}
              aria-pressed={active}
              className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-transform ${
                active
                  ? 'border-[#101426] scale-110 ring-2 ring-[#6B35DB] ring-offset-2 ring-offset-white'
                  : 'border-black/15 hover:scale-105'
              }`}
              style={{ backgroundColor: v.colorHex }}
            >
              {active && (
                <Check className="w-3.5 h-3.5 text-white mix-blend-difference" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
