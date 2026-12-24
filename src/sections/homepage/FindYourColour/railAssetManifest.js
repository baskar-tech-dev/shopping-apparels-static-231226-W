/**
 * Organized Asset & Silhouette Manifest for the Find Your Colour Showroom Rail.
 * Maps the 5 initial showroom products from the centralized PRODUCTS catalogue
 * to their garment silhouettes, genuine available photography, and missing transparent PNG assets.
 */

export const SHOWROOM_PRODUCT_IDS = [
  'ka-001', // Classic Cotton T-Shirt — White
  'ka-002', // Oversized Graphic T-Shirt — Beige / Black
  'ka-004', // Full Sleeve Henley — Black
  'ka-006', // Cotton Polo T-Shirt — Navy Blue
  'ka-008', // Zipper Collar Polo — Charcoal
];

export const GARMENT_SILHOUETTE_MAP = {
  'ka-001': {
    silhouette: 'classic-tee',
    basePhotoIsLight: true,
    allowMultiplyTint: true,
    defaultColor: 'White',
    restAngleDeg: 14,
    swingK: 0.92,
  },
  'ka-002': {
    silhouette: 'oversized-tee',
    basePhotoIsLight: false,
    allowMultiplyTint: false, // Graphic tee: preserve graphic print without blind CSS tint
    defaultColor: 'Beige',
    restAngleDeg: -12,
    swingK: 1.04,
  },
  'ka-004': {
    silhouette: 'full-sleeve-henley',
    basePhotoIsLight: false,
    allowMultiplyTint: false,
    defaultColor: 'Black',
    restAngleDeg: 15,
    swingK: 0.98,
  },
  'ka-006': {
    silhouette: 'classic-polo',
    basePhotoIsLight: false,
    allowMultiplyTint: false,
    defaultColor: 'Navy',
    restAngleDeg: -14,
    swingK: 0.95,
  },
  'ka-008': {
    silhouette: 'zipper-polo',
    basePhotoIsLight: false,
    allowMultiplyTint: false,
    defaultColor: 'Black',
    restAngleDeg: 13,
    swingK: 1.02,
  },
};

/**
 * Genuine available front images vs. missing transparent PNG colourway assets.
 * When a colourway entry is `null`, GarmentRenderer uses the anatomical silhouette
 * with fabric shading (and multiply-tinting only for plain white-base garments).
 */
export const GENUINE_COLOURWAY_ASSETS = {
  'ka-001': {
    White: null, // Requires transparent PNG cutout (front.jpg has white studio background)
    Black: null,
    Beige: null,
    Navy: null,
  },
  'ka-002': {
    Beige: null,
    Black: null,
    Grey: null,
    Green: null,
  },
  'ka-004': {
    Black: null,
    Grey: null,
    Beige: null,
  },
  'ka-006': {
    Navy: null, // Requires transparent PNG cutout (front.jpg has white studio background)
    White: null,
    Green: null,
  },
  'ka-008': {
    Black: null,
    Brown: null,
  },
};

export const MISSING_SHOWROOM_ASSETS_REPORT = [
  'public/assets/products/240-gsm-combed-basic-cotton-tee/{black,beige,navy,olive}-front.png (transparent cutouts)',
  'public/assets/products/heavy-drop-shoulder-oversized-tee/{beige,black,grey,green}-front.png (transparent cutouts)',
  'public/assets/products/slub-cotton-full-sleeve-henley/{black,grey,beige}-front.png (transparent cutouts)',
  'public/assets/products/pique-cotton-classic-polo/{white,green}-front.png (transparent cutouts)',
  'public/assets/products/matte-zipper-collar-polo/{black,brown}-front.png (transparent cutouts)',
];
