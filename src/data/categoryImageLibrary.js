/**
 * Centralized Category-Wise Image Library — COLOR NOVA
 * Tracks the 10-image-per-category (5 product-only + 5 model-worn) white-background library.
 * Generated assets are stored in /public/assets/products/<category-slug>/*.webp
 */

export const CATEGORY_IMAGE_LIBRARY = {
  'T-Shirts': {
    categoryId: 't-shirts',
    categoryName: 'T-Shirts',
    slug: 't-shirts',
    dimensions: { width: 900, height: 1200 },
    loadingPriority: 'high',
    productImages: [
      {
        role: 'front',
        src: '/assets/products/t-shirts/product-front.webp',
        alt: 'White 240 GSM combed cotton crew-neck T-shirt front view',
      },
      {
        role: 'back',
        src: '/assets/products/t-shirts/product-back.webp',
        alt: 'Charcoal black oversized cotton T-shirt back view',
      },
      {
        role: 'angle',
        src: '/assets/products/t-shirts/product-angle.webp',
        alt: 'Beige 240 GSM cotton crew-neck T-shirt three-quarter angle',
      },
      {
        role: 'detail',
        src: '/assets/products/t-shirts/product-detail.webp',
        alt: 'Navy blue combed cotton jersey collar and stitching detail',
      },
      {
        role: 'folded',
        src: '/assets/products/t-shirts/product-folded.webp',
        alt: 'Olive green cotton crew-neck T-shirt neatly folded',
      },
    ],
    modelImages: [
      {
        role: 'back',
        src: '/assets/products/t-shirts/model-back.webp',
        alt: 'Model wearing charcoal black oversized cotton T-shirt side-back view',
      },
      {
        role: 'detail',
        src: '/assets/products/t-shirts/model-detail.webp',
        alt: 'Model wearing navy slub cotton full-sleeve Henley button placket close-up',
      },
      {
        role: 'editorial',
        src: '/assets/products/t-shirts/model-editorial.webp',
        alt: 'Model wearing Breton navy-and-white striped relaxed cotton T-shirt',
      },
    ],
  },
};
