import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, RotateCcw } from 'lucide-react';
import { formatPrice } from '../../utils/formatters';

export function MobileFilterSheet({
  isOpen,
  onClose,
  facets,
  filters,
  onApplyFilters,
  onClearAll,
}) {
  const [draft, setDraft] = useState(filters);
  const [activeGroup, setActiveGroup] = useState('category');

  useEffect(() => {
    if (isOpen) {
      setDraft(filters);
    }
  }, [isOpen, filters]);

  const toggleDraftArray = (key, value) => {
    setDraft((prev) => {
      const curr = prev[key] || [];
      const next = curr.includes(value)
        ? curr.filter((v) => v !== value)
        : [...curr, value];
      return { ...prev, [key]: next };
    });
  };

  const groups = [
    { id: 'category', label: 'Category', items: facets.categories },
    { id: 'size', label: 'Size', items: facets.sizes },
    { id: 'color', label: 'Colour', items: facets.colors.map((c) => c.name) },
    { id: 'price', label: 'Price', items: ['price'] },
    { id: 'fit', label: 'Fit', items: facets.fits },
    { id: 'fabric', label: 'Fabric', items: facets.fabrics },
    { id: 'sleeve', label: 'Sleeve', items: facets.sleeves },
    { id: 'pattern', label: 'Pattern', items: facets.patterns },
    { id: 'gsmRange', label: 'GSM Weight', items: facets.gsmRanges },
    { id: 'neckType', label: 'Neck Type', items: facets.neckTypes },
    { id: 'availability', label: 'Availability', items: facets.availabilities },
  ].filter((g) => g.items.length > 0);

  const draftCount =
    draft.category.length +
    draft.size.length +
    draft.color.length +
    draft.fit.length +
    draft.fabric.length +
    draft.sleeve.length +
    draft.pattern.length +
    draft.gsmRange.length +
    draft.neckType.length +
    draft.availability.length +
    (draft.priceMax !== null ? 1 : 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex flex-col justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50"
          />
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="relative z-10 bg-[#F7F5F0] rounded-t-3xl h-[85vh] flex flex-col overflow-hidden shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Filters"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#DDD7CB] bg-white">
              <h2 className="font-display font-bold text-base">
                Filters {draftCount > 0 && `(${draftCount})`}
              </h2>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onClearAll();
                    onClose();
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#C85A32]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Clear All
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="p-1.5 rounded-full hover:bg-[#EFECE4]"
                  aria-label="Close filters"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Split Filter Explorer (Myntra-inspired two-pane mobile filter) */}
            <div className="flex-1 flex min-h-0">
              {/* Left Group List */}
              <div className="w-2/5 bg-[#EFECE4] border-r border-[#DDD7CB] overflow-y-auto">
                {groups.map((g) => {
                  const selectedLen = Array.isArray(draft[g.id]) ? draft[g.id].length : 0;
                  const isActive = activeGroup === g.id;
                  return (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setActiveGroup(g.id)}
                      className={`w-full px-4 py-3.5 text-left text-xs font-semibold flex items-center justify-between border-b border-[#DDD7CB]/60 ${
                        isActive ? 'bg-white text-[#C85A32]' : 'text-[#141413]'
                      }`}
                    >
                      <span>{g.label}</span>
                      {selectedLen > 0 && (
                        <span className="w-5 h-5 rounded-full bg-[#141413] text-white text-[10px] flex items-center justify-center">
                          {selectedLen}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Right Group Options */}
              <div className="w-3/5 bg-white p-4 overflow-y-auto space-y-2.5">
                {activeGroup === 'price' ? (
                  <div className="space-y-4 pt-2">
                    <p className="text-xs font-mono-spec uppercase text-[#5C5A55]">
                      Max Retail Price
                    </p>
                    <input
                      type="range"
                      min={facets.priceBounds.min}
                      max={facets.priceBounds.max}
                      step={50}
                      value={draft.priceMax ?? facets.priceBounds.max}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setDraft((prev) => ({
                          ...prev,
                          priceMax: val >= facets.priceBounds.max ? null : val,
                        }));
                      }}
                      className="w-full accent-[#C85A32]"
                    />
                    <p className="text-sm font-bold">
                      Up to {formatPrice(draft.priceMax ?? facets.priceBounds.max)}
                    </p>
                  </div>
                ) : (
                  groups
                    .find((g) => g.id === activeGroup)
                    ?.items.map((opt) => {
                      const checked = (draft[activeGroup] || []).includes(opt);
                      return (
                        <label
                          key={opt}
                          className="flex items-center gap-3 py-2 border-b border-[#EFECE4] text-sm cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleDraftArray(activeGroup, opt)}
                            className="rounded border-[#DDD7CB]"
                          />
                          <span>{opt}</span>
                        </label>
                      );
                    })
                )}
              </div>
            </div>

            {/* Bottom Apply Bar */}
            <div className="p-4 bg-white border-t border-[#DDD7CB] flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="w-1/3 py-3 rounded-full border border-[#DDD7CB] text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  onApplyFilters(draft);
                  onClose();
                }}
                className="w-2/3 py-3 rounded-full bg-[#141413] text-[#F7F5F0] text-xs font-semibold"
              >
                Apply Filters {draftCount > 0 ? `(${draftCount})` : ''}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
