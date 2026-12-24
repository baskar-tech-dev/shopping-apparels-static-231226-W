import { brandConfig } from '../config/brand.config';

/**
 * Format currency using centralized brand config.
 */
export function formatPrice(amount) {
  if (typeof amount !== 'number' || Number.isNaN(amount)) return '';
  return new Intl.NumberFormat(brandConfig.currency.locale, {
    style: 'currency',
    currency: brandConfig.currency.code,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Compute discount percentage if originalPrice > retailPrice.
 */
export function getDiscountPercent(retailPrice, originalPrice) {
  if (!originalPrice || originalPrice <= retailPrice) return 0;
  return Math.round(((originalPrice - retailPrice) / originalPrice) * 100);
}

/**
 * Compute total stock across all variants of a product.
 */
export function getTotalProductStock(product) {
  if (!product?.variants?.length) return 0;
  return product.variants.reduce((sum, variant) => {
    const sizeStocks = Object.values(variant.stockBySize || {});
    return sum + sizeStocks.reduce((a, b) => a + b, 0);
  }, 0);
}

/**
 * Get all unique sizes available (stock > 0) or defined for a product.
 */
export function getProductSizes(product, onlyInStock = false) {
  if (!product?.variants?.length) return [];
  const sizeOrder = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'];
  const sizeSet = new Set();
  product.variants.forEach((v) => {
    Object.entries(v.stockBySize || {}).forEach(([size, qty]) => {
      if (!onlyInStock || qty > 0) {
        sizeSet.add(size);
      }
    });
  });
  return Array.from(sizeSet).sort((a, b) => {
    const idxA = sizeOrder.indexOf(a);
    const idxB = sizeOrder.indexOf(b);
    if (idxA === -1 && idxB === -1) return a.localeCompare(b);
    if (idxA === -1) return 1;
    if (idxB === -1) return -1;
    return idxA - idxB;
  });
}

/**
 * Get GSM range bucket label for filtering.
 */
export function getGsmRange(gsm) {
  if (!gsm) return null;
  if (gsm < 190) return 'Light (< 190 GSM)';
  if (gsm <= 240) return 'Midweight (190–240 GSM)';
  if (gsm <= 320) return 'Heavyweight (241–320 GSM)';
  return 'Ultra Heavy (320+ GSM)';
}
