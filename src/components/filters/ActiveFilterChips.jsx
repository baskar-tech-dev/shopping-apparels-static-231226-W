import React from 'react';
import { X } from 'lucide-react';
import { formatPrice } from '../../utils/formatters';

export function ActiveFilterChips({ filters, onRemoveChip, onClearAll }) {
  const chips = [];

  if (filters.search?.trim()) {
    chips.push({ key: 'search', value: filters.search, label: `Search: "${filters.search}"` });
  }

  const arrayLabels = {
    collection: 'Collection',
    category: 'Category',
    size: 'Size',
    color: 'Colour',
    fit: 'Fit',
    fabric: 'Fabric',
    sleeve: 'Sleeve',
    pattern: 'Pattern',
    availability: 'Stock',
    gsmRange: 'GSM',
    neckType: 'Neck',
  };

  Object.entries(arrayLabels).forEach(([key, prefix]) => {
    (filters[key] || []).forEach((val) => {
      chips.push({ key, value: val, label: `${prefix}: ${val}` });
    });
  });

  if (filters.priceMax !== null && filters.priceMax !== undefined) {
    chips.push({
      key: 'priceMax',
      value: filters.priceMax,
      label: `Max Price: ${formatPrice(filters.priceMax)}`,
    });
  }

  if (filters.minRating > 0) {
    chips.push({
      key: 'minRating',
      value: filters.minRating,
      label: `Rating: ${filters.minRating}★+`,
    });
  }

  if (filters.minDiscount > 0) {
    chips.push({
      key: 'minDiscount',
      value: filters.minDiscount,
      label: `Discount: ${filters.minDiscount}%+`,
    });
  }

  if (chips.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2 mb-5">
      {chips.map((chip) => (
        <button
          key={`${chip.key}-${chip.value}`}
          type="button"
          onClick={() => onRemoveChip(chip.key, chip.value)}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#E4E7EC] hover:border-[#6B35DB] text-xs font-medium text-[#101426] transition-colors"
        >
          <span>{chip.label}</span>
          <X className="w-3 h-3 text-[#667085]" />
        </button>
      ))}
      <button
        type="button"
        onClick={onClearAll}
        className="text-xs font-semibold text-[#6B35DB] hover:underline px-2 py-1"
      >
        Clear All
      </button>
    </div>
  );
}
