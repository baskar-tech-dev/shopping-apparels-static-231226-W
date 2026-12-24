import React from 'react';
import { formatPrice } from '../../../../utils/formatters';

/**
 * Non-rotating warm-ivory hangtag attached near the hanger neck.
 */
export function GarmentPriceTag({ price, isSelected = false }) {
  return (
    <div className="fyc-price-tag">
      {/* Thin hangtag string */}
      <div className="w-px h-3 bg-[#667085]/60 mx-auto" />
      <div
        className={`px-2.5 py-1 rounded-md text-[11px] font-mono-spec font-bold tracking-tight shadow-sm border transition-colors ${
          isSelected
            ? 'bg-[#101426] text-white border-[#6B35DB]'
            : 'bg-white text-[#101426] border-[#E4E7EC]'
        }`}
      >
        {formatPrice(price)}
      </div>
    </div>
  );
}
