import { getDiscountPercent, getGsmRange, getTotalProductStock } from '../utils/formatters';

export const DEFAULT_FILTERS = {
  search: '',
  collection: [],
  category: [],
  size: [],
  color: [],
  fit: [],
  fabric: [],
  sleeve: [],
  pattern: [],
  availability: [],
  gsmRange: [],
  neckType: [],
  minRating: 0,
  minDiscount: 0,
  priceMin: null,
  priceMax: null,
};

export const SORT_OPTIONS = [
  { value: 'recommended', label: 'Recommended' },
  { value: 'newest', label: "What's New" },
  { value: 'popularity', label: 'Popularity' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Customer Rating' },
  { value: 'discount', label: 'Discount' },
];

/**
 * Derive available filter facets strictly from the product dataset.
 */
export function deriveAvailableFacets(products) {
  const sizeOrder = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'];
  const gsmOrder = [
    'Light (< 190 GSM)',
    'Midweight (190–240 GSM)',
    'Heavyweight (241–320 GSM)',
    'Ultra Heavy (320+ GSM)',
  ];

  const sets = {
    category: new Set(),
    collection: new Set(),
    size: new Set(),
    color: new Map(), // colorName -> hex
    fit: new Set(),
    fabric: new Set(),
    sleeve: new Set(),
    pattern: new Set(),
    availability: new Set(),
    gsmRange: new Set(),
    neckType: new Set(),
  };

  let minPrice = Infinity;
  let maxPrice = 0;
  let hasRatings = false;
  let hasDiscounts = false;

  products.forEach((p) => {
    if (p.category) sets.category.add(p.category);
    if (p.collection) sets.collection.add(p.collection);
    if (p.fit) sets.fit.add(p.fit);
    if (p.fabric) sets.fabric.add(p.fabric);
    if (p.sleeveType) sets.sleeve.add(p.sleeveType);
    if (p.pattern) sets.pattern.add(p.pattern);
    if (p.neckType) sets.neckType.add(p.neckType);

    const gsmBucket = getGsmRange(p.gsm);
    if (gsmBucket) sets.gsmRange.add(gsmBucket);

    const stock = getTotalProductStock(p);
    sets.availability.add(stock > 0 ? 'In Stock' : 'Out of Stock');

    if (p.retailPrice < minPrice) minPrice = p.retailPrice;
    if (p.retailPrice > maxPrice) maxPrice = p.retailPrice;
    if (typeof p.rating === 'number' && p.rating > 0) hasRatings = true;
    if (getDiscountPercent(p.retailPrice, p.originalPrice) > 0) hasDiscounts = true;

    (p.variants || []).forEach((v) => {
      if (v.colorName && !sets.color.has(v.colorName)) {
        sets.color.set(v.colorName, v.colorHex);
      }
      Object.entries(v.stockBySize || {}).forEach(([size, qty]) => {
        if (qty > 0) sets.size.add(size);
      });
    });
  });

  return {
    categories: Array.from(sets.category),
    collections: Array.from(sets.collection),
    sizes: Array.from(sets.size).sort((a, b) => sizeOrder.indexOf(a) - sizeOrder.indexOf(b)),
    colors: Array.from(sets.color.entries()).map(([name, hex]) => ({ name, hex })),
    fits: Array.from(sets.fit),
    fabrics: Array.from(sets.fabric),
    sleeves: Array.from(sets.sleeve),
    patterns: Array.from(sets.pattern),
    availabilities: Array.from(sets.availability),
    gsmRanges: Array.from(sets.gsmRange).sort((a, b) => gsmOrder.indexOf(a) - gsmOrder.indexOf(b)),
    neckTypes: Array.from(sets.neckType),
    priceBounds: {
      min: minPrice === Infinity ? 0 : minPrice,
      max: maxPrice || 5000,
    },
    hasRatings,
    hasDiscounts,
  };
}

/**
 * Filter products using active filter state.
 */
export function filterProducts(products, filters) {
  return products.filter((p) => {
    // Search query
    if (filters.search?.trim()) {
      const q = filters.search.trim().toLowerCase();
      const haystack = [
        p.name,
        p.category,
        p.subcategory,
        p.description,
        p.fabric,
        p.fit,
        p.pattern,
        p.neckType,
        p.collection,
        p.sku,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }

    if (filters.collection?.length && !filters.collection.includes(p.collection)) return false;
    if (filters.category?.length && !filters.category.includes(p.category)) return false;
    if (filters.fit?.length && !filters.fit.includes(p.fit)) return false;
    if (filters.fabric?.length && !filters.fabric.includes(p.fabric)) return false;
    if (filters.sleeve?.length && !filters.sleeve.includes(p.sleeveType)) return false;
    if (filters.pattern?.length && !filters.pattern.includes(p.pattern)) return false;
    if (filters.neckType?.length && !filters.neckType.includes(p.neckType)) return false;

    if (filters.gsmRange?.length) {
      const bucket = getGsmRange(p.gsm);
      if (!filters.gsmRange.includes(bucket)) return false;
    }

    if (filters.availability?.length) {
      const status = getTotalProductStock(p) > 0 ? 'In Stock' : 'Out of Stock';
      if (!filters.availability.includes(status)) return false;
    }

    if (filters.color?.length) {
      const productColors = (p.variants || []).map((v) => v.colorName);
      if (!filters.color.some((c) => productColors.includes(c))) return false;
    }

    if (filters.size?.length) {
      const hasMatchingSize = (p.variants || []).some((v) =>
        filters.size.some((s) => (v.stockBySize?.[s] || 0) > 0)
      );
      if (!hasMatchingSize) return false;
    }

    if (filters.priceMin !== null && p.retailPrice < filters.priceMin) return false;
    if (filters.priceMax !== null && p.retailPrice > filters.priceMax) return false;

    if (filters.minRating > 0 && (p.rating || 0) < filters.minRating) return false;

    if (filters.minDiscount > 0) {
      const disc = getDiscountPercent(p.retailPrice, p.originalPrice);
      if (disc < filters.minDiscount) return false;
    }

    return true;
  });
}

/**
 * Sort products strictly using actual product fields.
 */
export function sortProducts(products, sortBy) {
  const list = [...products];
  switch (sortBy) {
    case 'newest':
      return list.sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival) || b.id.localeCompare(a.id));
    case 'popularity':
      return list.sort((a, b) => (b.popularityScore || 0) - (a.popularityScore || 0));
    case 'price-asc':
      return list.sort((a, b) => a.retailPrice - b.retailPrice);
    case 'price-desc':
      return list.sort((a, b) => b.retailPrice - a.retailPrice);
    case 'rating':
      return list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    case 'discount':
      return list.sort(
        (a, b) =>
          getDiscountPercent(b.retailPrice, b.originalPrice) -
          getDiscountPercent(a.retailPrice, a.originalPrice)
      );
    case 'recommended':
    default:
      return list.sort(
        (a, b) =>
          Number(b.isFeatured) - Number(a.isFeatured) ||
          (b.popularityScore || 0) - (a.popularityScore || 0)
      );
  }
}

/**
 * Parse URLSearchParams into filter state + sort.
 */
export function parseFiltersFromSearchParams(searchParams) {
  const arrayKeys = [
    'collection',
    'category',
    'size',
    'color',
    'fit',
    'fabric',
    'sleeve',
    'pattern',
    'availability',
    'gsmRange',
    'neckType',
  ];

  const parsed = { ...DEFAULT_FILTERS };
  arrayKeys.forEach((key) => {
    const val = searchParams.getAll(key);
    if (val.length) {
      parsed[key] = val.flatMap((v) => v.split(',')).filter(Boolean);
    }
  });

  if (searchParams.get('q')) parsed.search = searchParams.get('q');
  if (searchParams.get('priceMin')) parsed.priceMin = Number(searchParams.get('priceMin'));
  if (searchParams.get('priceMax')) parsed.priceMax = Number(searchParams.get('priceMax'));
  if (searchParams.get('minRating')) parsed.minRating = Number(searchParams.get('minRating'));
  if (searchParams.get('minDiscount')) parsed.minDiscount = Number(searchParams.get('minDiscount'));

  const sort = searchParams.get('sort') || 'recommended';
  return { filters: parsed, sort };
}

/**
 * Serialize filter state + sort into URLSearchParams.
 */
export function serializeFiltersToSearchParams(filters, sort) {
  const params = new URLSearchParams();
  const arrayKeys = [
    'collection',
    'category',
    'size',
    'color',
    'fit',
    'fabric',
    'sleeve',
    'pattern',
    'availability',
    'gsmRange',
    'neckType',
  ];

  arrayKeys.forEach((key) => {
    if (filters[key]?.length) {
      params.set(key, filters[key].join(','));
    }
  });

  if (filters.search?.trim()) params.set('q', filters.search.trim());
  if (filters.priceMin !== null && filters.priceMin !== undefined) params.set('priceMin', String(filters.priceMin));
  if (filters.priceMax !== null && filters.priceMax !== undefined) params.set('priceMax', String(filters.priceMax));
  if (filters.minRating > 0) params.set('minRating', String(filters.minRating));
  if (filters.minDiscount > 0) params.set('minDiscount', String(filters.minDiscount));
  if (sort && sort !== 'recommended') params.set('sort', sort);

  return params;
}
