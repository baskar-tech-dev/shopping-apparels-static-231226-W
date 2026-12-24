import React, { useState } from 'react';
import { ChevronDown, RotateCcw } from 'lucide-react';
import { formatPrice } from '../../utils/formatters';

function FilterSection({ title, defaultOpen = false, children }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-[#DDD7CB] py-3.5">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between text-left text-xs font-mono-spec uppercase tracking-wider font-semibold text-[#141413]"
      >
        <span>{title}</span>
        <ChevronDown
          className={`w-4 h-4 text-[#5C5A55] transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && <div className="mt-3 space-y-2">{children}</div>}
    </div>
  );
}

export function FilterSidebar({
  facets,
  filters,
  onToggleArrayFilter,
  onUpdateFilter,
  onClearAll,
  activeCount,
}) {
  const minBound = facets.priceBounds.min;
  const maxBound = facets.priceBounds.max;
  const currentMax = filters.priceMax ?? maxBound;

  return (
    <aside className="w-full bg-white rounded-2xl border border-[#E4E7EC] p-5" aria-label="Product Filters">
      <div className="flex items-center justify-between pb-3.5 border-b border-[#E4E7EC]">
        <h2 className="font-sans font-bold text-base text-[#101426]">
          Filters {activeCount > 0 && `(${activeCount})`}
        </h2>
        {activeCount > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#6B35DB] hover:underline"
          >
            <RotateCcw className="w-3 h-3" />
            Clear All
          </button>
        )}
      </div>

      {/* Category */}
      {facets.categories.length > 0 && (
        <FilterSection title="Category" defaultOpen>
          {facets.categories.map((cat) => (
            <label key={cat} className="flex items-center gap-2.5 text-sm text-[#141413] cursor-pointer">
              <input
                type="checkbox"
                checked={filters.category.includes(cat)}
                onChange={() => onToggleArrayFilter('category', cat)}
                className="rounded border-[#DDD7CB] text-[#141413] focus:ring-[#C85A32]"
              />
              <span>{cat}</span>
            </label>
          ))}
        </FilterSection>
      )}

      {/* Size */}
      {facets.sizes.length > 0 && (
        <FilterSection title="Size" defaultOpen>
          <div className="flex flex-wrap gap-1.5">
            {facets.sizes.map((size) => {
              const active = filters.size.includes(size);
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => onToggleArrayFilter('size', size)}
                  className={`px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-[#6B35DB] text-white border-[#6B35DB]'
                      : 'bg-[#F5F6FA] text-[#101426] border-[#E4E7EC] hover:border-[#6B35DB]'
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </FilterSection>
      )}

      {/* Colour */}
      {facets.colors.length > 0 && (
        <FilterSection title="Colour" defaultOpen>
          <div className="grid grid-cols-2 gap-2">
            {facets.colors.map((c) => {
              const active = filters.color.includes(c.name);
              return (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => onToggleArrayFilter('color', c.name)}
                  className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg border text-xs text-left transition-colors ${
                    active
                      ? 'border-[#141413] bg-[#EFECE4] font-semibold'
                      : 'border-[#DDD7CB] hover:border-[#141413]/50'
                  }`}
                >
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-black/20 shrink-0"
                    style={{ backgroundColor: c.hex }}
                  />
                  <span className="truncate">{c.name}</span>
                </button>
              );
            })}
          </div>
        </FilterSection>
      )}

      {/* Price Range */}
      <FilterSection title="Price" defaultOpen>
        <div className="space-y-3">
          <input
            type="range"
            min={minBound}
            max={maxBound}
            step={50}
            value={currentMax}
            onChange={(e) => {
              const val = Number(e.target.value);
              onUpdateFilter('priceMax', val >= maxBound ? null : val);
            }}
            className="w-full accent-[#6B35DB] cursor-pointer"
            aria-label="Maximum price"
          />
          <div className="flex items-center justify-between text-xs font-mono-spec text-[#5C5A55]">
            <span>{formatPrice(filters.priceMin ?? minBound)}</span>
            <span>Up to {formatPrice(currentMax)}</span>
          </div>
        </div>
      </FilterSection>

      {/* Fit */}
      {facets.fits.length > 0 && (
        <FilterSection title="Fit" defaultOpen>
          {facets.fits.map((fit) => (
            <label key={fit} className="flex items-center gap-2.5 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={filters.fit.includes(fit)}
                onChange={() => onToggleArrayFilter('fit', fit)}
                className="rounded border-[#DDD7CB]"
              />
              <span>{fit}</span>
            </label>
          ))}
        </FilterSection>
      )}

      {/* Fabric */}
      {facets.fabrics.length > 0 && (
        <FilterSection title="Fabric">
          {facets.fabrics.map((fab) => (
            <label key={fab} className="flex items-center gap-2.5 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={filters.fabric.includes(fab)}
                onChange={() => onToggleArrayFilter('fabric', fab)}
                className="rounded border-[#DDD7CB]"
              />
              <span>{fab}</span>
            </label>
          ))}
        </FilterSection>
      )}

      {/* Sleeve */}
      {facets.sleeves.length > 0 && (
        <FilterSection title="Sleeve">
          {facets.sleeves.map((slv) => (
            <label key={slv} className="flex items-center gap-2.5 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={filters.sleeve.includes(slv)}
                onChange={() => onToggleArrayFilter('sleeve', slv)}
                className="rounded border-[#DDD7CB]"
              />
              <span>{slv}</span>
            </label>
          ))}
        </FilterSection>
      )}

      {/* Pattern */}
      {facets.patterns.length > 0 && (
        <FilterSection title="Pattern">
          {facets.patterns.map((pat) => (
            <label key={pat} className="flex items-center gap-2.5 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={filters.pattern.includes(pat)}
                onChange={() => onToggleArrayFilter('pattern', pat)}
                className="rounded border-[#DDD7CB]"
              />
              <span>{pat}</span>
            </label>
          ))}
        </FilterSection>
      )}

      {/* GSM */}
      {facets.gsmRanges.length > 0 && (
        <FilterSection title="GSM Weight">
          {facets.gsmRanges.map((gsm) => (
            <label key={gsm} className="flex items-center gap-2.5 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={filters.gsmRange.includes(gsm)}
                onChange={() => onToggleArrayFilter('gsmRange', gsm)}
                className="rounded border-[#DDD7CB]"
              />
              <span className="text-xs">{gsm}</span>
            </label>
          ))}
        </FilterSection>
      )}

      {/* Neck Type */}
      {facets.neckTypes.length > 0 && (
        <FilterSection title="Neck Type">
          {facets.neckTypes.map((neck) => (
            <label key={neck} className="flex items-center gap-2.5 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={filters.neckType.includes(neck)}
                onChange={() => onToggleArrayFilter('neckType', neck)}
                className="rounded border-[#DDD7CB]"
              />
              <span>{neck}</span>
            </label>
          ))}
        </FilterSection>
      )}

      {/* Availability */}
      {facets.availabilities.length > 0 && (
        <FilterSection title="Availability">
          {facets.availabilities.map((av) => (
            <label key={av} className="flex items-center gap-2.5 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={filters.availability.includes(av)}
                onChange={() => onToggleArrayFilter('availability', av)}
                className="rounded border-[#DDD7CB]"
              />
              <span>{av}</span>
            </label>
          ))}
        </FilterSection>
      )}

      {/* Rating (only when dataset has ratings) */}
      {facets.hasRatings && (
        <FilterSection title="Customer Rating">
          {[4.5, 4.0].map((ratingVal) => (
            <label key={ratingVal} className="flex items-center gap-2.5 text-sm cursor-pointer">
              <input
                type="radio"
                name="ratingFilter"
                checked={filters.minRating === ratingVal}
                onChange={() =>
                  onUpdateFilter('minRating', filters.minRating === ratingVal ? 0 : ratingVal)
                }
              />
              <span>{ratingVal}★ & above</span>
            </label>
          ))}
          {filters.minRating > 0 && (
            <button
              type="button"
              onClick={() => onUpdateFilter('minRating', 0)}
              className="text-xs text-[#C85A32] hover:underline"
            >
              Reset rating
            </button>
          )}
        </FilterSection>
      )}

      {/* Discount (only when dataset has valid discounts) */}
      {facets.hasDiscounts && (
        <FilterSection title="Discount">
          {[10, 15, 20].map((disc) => (
            <label key={disc} className="flex items-center gap-2.5 text-sm cursor-pointer">
              <input
                type="radio"
                name="discountFilter"
                checked={filters.minDiscount === disc}
                onChange={() =>
                  onUpdateFilter('minDiscount', filters.minDiscount === disc ? 0 : disc)
                }
              />
              <span>{disc}% and above</span>
            </label>
          ))}
          {filters.minDiscount > 0 && (
            <button
              type="button"
              onClick={() => onUpdateFilter('minDiscount', 0)}
              className="text-xs text-[#C85A32] hover:underline"
            >
              Reset discount
            </button>
          )}
        </FilterSection>
      )}
    </aside>
  );
}
