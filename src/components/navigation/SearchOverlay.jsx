import React, { useState, useMemo, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X, ArrowRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatPrice } from '../../utils/formatters';

const QUICK_SEARCH_TAGS = [
  '240 GSM',
  'Polo',
  'Oversized',
  'Hoodie',
  'Henley',
  'Track Pants',
  'Activewear',
  'Shorts',
];

export function SearchOverlay() {
  const { isSearchOpen, setIsSearchOpen, products } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 80);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter((p) =>
        [p.name, p.category, p.subcategory, p.fabric, p.fit, p.pattern, p.sku]
          .filter(Boolean)
          .join(' ')
          .toLowerCase()
          .includes(q)
      )
      .slice(0, 6);
  }, [query, products]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    setIsSearchOpen(false);
    navigate(`/shop?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 flex flex-col">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSearchOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
          />
          <motion.div
            initial={{ y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -24, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="relative bg-[#FFFFFF] border-b border-[#E4E7EC] shadow-2xl z-10 px-4 sm:px-8 py-6"
          >
            <div className="max-w-4xl mx-auto">
              <form onSubmit={handleSubmit} className="relative flex items-center">
                <Search className="w-5 h-5 text-[#5C5A55] absolute left-4" />
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search T-Shirts, Polo, 420 GSM Hoodie, Oversized, Track Pants..."
                  className="w-full pl-12 pr-24 py-3.5 rounded-full bg-white border border-[#DDD7CB] text-sm sm:text-base focus:outline-none focus:border-[#141413]"
                />
                {query && (
                  <button
                    type="submit"
                    className="absolute right-12 px-3 py-1.5 rounded-full bg-[#141413] text-[#F7F5F0] text-xs font-semibold hover:bg-[#C85A32] transition-colors"
                  >
                    Search
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsSearchOpen(false)}
                  className="absolute right-3 p-1.5 rounded-full hover:bg-[#EFECE4]"
                  aria-label="Close search"
                >
                  <X className="w-5 h-5" />
                </button>
              </form>

              {/* Quick Tags */}
              {!query && (
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="font-mono-spec text-[11px] uppercase tracking-wider text-[#5C5A55] mr-1">
                    Popular:
                  </span>
                  {QUICK_SEARCH_TAGS.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => {
                        setIsSearchOpen(false);
                        navigate(`/shop?q=${encodeURIComponent(tag)}`);
                      }}
                      className="px-3 py-1 rounded-full bg-[#EFECE4] hover:bg-[#E6E1D6] text-xs font-medium text-[#141413] transition-colors"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              )}

              {/* Live Results */}
              {query && (
                <div className="mt-5">
                  {results.length === 0 ? (
                    <p className="text-sm text-[#5C5A55] py-4">
                      No garments matching "{query}". Try searching by category, fit, or GSM.
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                      {results.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setIsSearchOpen(false);
                            navigate(`/product/${item.slug}`);
                          }}
                          className="flex items-center gap-3 p-2.5 rounded-xl bg-white border border-[#DDD7CB] hover:border-[#141413] text-left transition-colors group"
                        >
                          <img
                            src={item.images[0]}
                            alt={item.imageAlt || item.name}
                            className="w-14 h-16 object-cover rounded-lg bg-[#EFECE4] shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-mono-spec text-[#5C5A55] uppercase">
                              {item.category}
                            </p>
                            <p className="text-sm font-semibold text-[#141413] truncate group-hover:text-[#C85A32]">
                              {item.name}
                            </p>
                            <p className="text-xs font-bold mt-0.5">{formatPrice(item.retailPrice)}</p>
                          </div>
                          <ArrowRight className="w-4 h-4 text-[#5C5A55] shrink-0" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
