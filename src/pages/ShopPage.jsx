import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, ArrowUpDown, ChevronRight, RotateCcw, Search } from 'lucide-react';
import { Container } from '../components/common/Container';
import { ProductGrid } from '../components/products/ProductGrid';
import { FilterSidebar } from '../components/filters/FilterSidebar';
import { ActiveFilterChips } from '../components/filters/ActiveFilterChips';
import { MobileFilterSheet } from '../components/filters/MobileFilterSheet';
import { useStore } from '../context/StoreContext';
import { usePageMeta } from '../hooks/usePageMeta';
import {
  DEFAULT_FILTERS,
  SORT_OPTIONS,
  deriveAvailableFacets,
  filterProducts,
  parseFiltersFromSearchParams,
  serializeFiltersToSearchParams,
  sortProducts,
} from '../services/filterService';

const PAGE_SIZE = 12;

export function ShopPage() {
  const { products, setIsSearchOpen } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [mobileSortOpen, setMobileSortOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const { filters, sort } = useMemo(
    () => parseFiltersFromSearchParams(searchParams),
    [searchParams]
  );

  const activeCategory = filters.categories?.[0];
  usePageMeta({
    title: activeCategory
      ? `${activeCategory} | Shop Color Nova`
      : 'Shop All Apparel | Color Nova',
    description: activeCategory
      ? `Browse ${activeCategory} from Color Nova. Discover quality fabrics, modern fits, and everyday styling.`
      : 'Browse all Color Nova T-shirts, polo T-shirts, hoodies, sweatshirts, shorts, track pants, and activewear.',
    path: activeCategory
      ? `/shop?category=${encodeURIComponent(activeCategory)}`
      : '/shop',
  });

  const facets = useMemo(() => deriveAvailableFacets(products), [products]);

  const filteredProducts = useMemo(() => {
    const filtered = filterProducts(products, filters);
    return sortProducts(filtered, sort);
  }, [products, filters, sort]);

  const updateState = (nextFilters, nextSort = sort) => {
    setVisibleCount(PAGE_SIZE);
    const params = serializeFiltersToSearchParams(nextFilters, nextSort);
    setSearchParams(params, { replace: true });
  };

  const toggleArrayFilter = (key, value) => {
    const curr = filters[key] || [];
    const next = curr.includes(value)
      ? curr.filter((v) => v !== value)
      : [...curr, value];
    updateState({ ...filters, [key]: next });
  };

  const updateSingleFilter = (key, value) => {
    updateState({ ...filters, [key]: value });
  };

  const removeChip = (key, value) => {
    if (Array.isArray(filters[key])) {
      updateState({
        ...filters,
        [key]: filters[key].filter((v) => v !== value),
      });
    } else if (key === 'search') {
      updateState({ ...filters, search: '' });
    } else if (key === 'priceMax') {
      updateState({ ...filters, priceMax: null });
    } else {
      updateState({ ...filters, [key]: 0 });
    }
  };

  const clearAll = () => {
    updateState(DEFAULT_FILTERS, 'recommended');
  };

  const activeCount =
    (filters.search ? 1 : 0) +
    filters.collection.length +
    filters.category.length +
    filters.size.length +
    filters.color.length +
    filters.fit.length +
    filters.fabric.length +
    filters.sleeve.length +
    filters.pattern.length +
    filters.gsmRange.length +
    filters.neckType.length +
    filters.availability.length +
    (filters.priceMax !== null ? 1 : 0) +
    (filters.minRating > 0 ? 1 : 0) +
    (filters.minDiscount > 0 ? 1 : 0);

  const displayedProducts = filteredProducts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProducts.length;

  return (
    <div className="min-h-screen bg-[#F5F6FA] pb-20">
      {/* Top Breadcrumb + Title Header */}
      <div className="bg-white border-b border-[#E4E7EC] py-6 sm:py-8">
        <Container>
          <nav className="flex items-center gap-1.5 text-xs text-[#667085] mb-3" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-[#6B35DB]">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#101426] font-medium">Shop</span>
            {filters.category.length === 1 && (
              <>
                <ChevronRight className="w-3.5 h-3.5" />
                <span className="text-[#6B35DB] font-medium">{filters.category[0]}</span>
              </>
            )}
          </nav>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1 className="font-display uppercase tracking-wide text-3xl sm:text-4xl text-[#101426]">
                {filters.category.length === 1
                  ? filters.category[0]
                  : filters.collection.length === 1
                  ? `${filters.collection[0]} Collection`
                  : 'All Apparel'}
              </h1>
              <p className="text-sm text-[#667085] mt-1">
                Showing <strong className="text-[#101426]">{filteredProducts.length}</strong>{' '}
                {filteredProducts.length === 1 ? 'garment' : 'garments'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F5F6FA] border border-[#E4E7EC] text-xs font-medium text-[#667085] hover:border-[#6B35DB] hover:text-[#6B35DB] self-start sm:self-auto transition-colors"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Search catalogue...</span>
            </button>
          </div>

          {/* Horizontal Category Shortcuts */}
          <div className="mt-5 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            <button
              type="button"
              onClick={() => updateSingleFilter('category', [])}
              className={`shrink-0 px-4 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                filters.category.length === 0
                  ? 'bg-[#101426] text-white border-[#101426]'
                  : 'bg-[#F5F6FA] text-[#101426] border-[#E4E7EC] hover:border-[#6B35DB]'
              }`}
            >
              All Categories
            </button>
            {facets.categories.map((cat) => {
              const active = filters.category.includes(cat);
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => toggleArrayFilter('category', cat)}
                  className={`shrink-0 px-4 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                    active
                      ? 'btn-brand-primary border-transparent'
                      : 'bg-[#F5F6FA] text-[#101426] border-[#E4E7EC] hover:border-[#6B35DB]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </Container>
      </div>

      {/* Main Content Area */}
      <Container className="pt-6 sm:pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Desktop Left Filter Sidebar */}
          <div className="hidden lg:block lg:col-span-3 sticky top-24">
            <FilterSidebar
              facets={facets}
              filters={filters}
              onToggleArrayFilter={toggleArrayFilter}
              onUpdateFilter={updateSingleFilter}
              onClearAll={clearAll}
              activeCount={activeCount}
            />
          </div>

          {/* Right Product Grid & Sorting */}
          <div className="lg:col-span-9">
            {/* Desktop Sorting Toolbar */}
            <div className="hidden lg:flex items-center justify-between mb-5 pb-3 border-b border-[#E4E7EC]">
              <p className="text-xs font-mono-spec uppercase tracking-wider text-[#667085]">
                {activeCount > 0 ? `${activeCount} active filter(s)` : 'All Filters Clear'}
              </p>

              <div className="flex items-center gap-2.5">
                <label htmlFor="desktop-sort" className="text-xs font-semibold text-[#667085]">
                  Sort by:
                </label>
                <select
                  id="desktop-sort"
                  value={sort}
                  onChange={(e) => updateState(filters, e.target.value)}
                  className="px-3.5 py-2 rounded-full bg-white border border-[#E4E7EC] text-xs font-semibold text-[#101426] focus:outline-none focus:border-[#6B35DB]"
                >
                  {SORT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Active Filter Chips */}
            <ActiveFilterChips
              filters={filters}
              onRemoveChip={removeChip}
              onClearAll={clearAll}
            />

            {/* Product Grid or Empty State */}
            {displayedProducts.length === 0 ? (
              <div className="rounded-3xl bg-white border border-[#E4E7EC] p-12 text-center">
                <h2 className="font-display uppercase tracking-wide text-2xl text-[#101426]">
                  No garments match these filters
                </h2>
                <p className="text-sm text-[#667085] mt-2 max-w-md mx-auto">
                  Try removing a few filter selections or resetting all filters to browse the full catalogue.
                </p>
                <button
                  type="button"
                  onClick={clearAll}
                  className="btn-brand-primary mt-6 px-6 py-2.5 rounded-full text-xs font-semibold inline-flex items-center gap-2"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset All Filters</span>
                </button>
              </div>
            ) : (
              <>
                <ProductGrid products={displayedProducts} columns="shop" />

                {/* Load More */}
                {hasMore && (
                  <div className="mt-10 flex justify-center">
                    <button
                      type="button"
                      onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                      className="btn-brand-secondary px-8 py-3 rounded-full text-xs font-semibold"
                    >
                      Load More Garments ({filteredProducts.length - visibleCount} remaining)
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </Container>

      {/* Mobile Sticky Bottom Filter & Sort Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-[#DDD7CB] grid grid-cols-2 divide-x divide-[#DDD7CB] shadow-lg">
        <button
          type="button"
          onClick={() => setMobileSortOpen(!mobileSortOpen)}
          className="py-3.5 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-[#141413]"
        >
          <ArrowUpDown className="w-4 h-4" />
          <span>Sort</span>
        </button>
        <button
          type="button"
          onClick={() => setMobileFilterOpen(true)}
          className="py-3.5 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-[#141413]"
        >
          <SlidersHorizontal className="w-4 h-4" />
          <span>Filter {activeCount > 0 ? `(${activeCount})` : ''}</span>
        </button>
      </div>

      {/* Mobile Sort Dropdown Sheet */}
      {mobileSortOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex flex-col justify-end">
          <div
            onClick={() => setMobileSortOpen(false)}
            className="fixed inset-0 bg-black/45"
          />
          <div className="relative z-10 bg-white rounded-t-3xl p-5 space-y-2">
            <p className="font-mono-spec text-[11px] uppercase tracking-widest text-[#5C5A55] pb-2 border-b border-[#EFECE4]">
              Sort Garments By
            </p>
            {SORT_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  updateState(filters, opt.value);
                  setMobileSortOpen(false);
                }}
                className={`w-full py-2.5 text-left text-sm font-medium flex items-center justify-between ${
                  sort === opt.value ? 'text-[#C85A32] font-bold' : 'text-[#141413]'
                }`}
              >
                <span>{opt.label}</span>
                {sort === opt.value && <span className="w-2 h-2 rounded-full bg-[#C85A32]" />}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Mobile Filter Drawer */}
      <MobileFilterSheet
        isOpen={mobileFilterOpen}
        onClose={() => setMobileFilterOpen(false)}
        facets={facets}
        filters={filters}
        onApplyFilters={(nextFilters) => updateState(nextFilters, sort)}
        onClearAll={clearAll}
      />
    </div>
  );
}
