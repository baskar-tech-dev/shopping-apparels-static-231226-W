/**
 * Centralized Homepage Content & Merchandising Configuration — COLOR NOVA
 * All product IDs, categories, and links reference real catalog data in src/data/products.js.
 */

export const ANNOUNCEMENT_MESSAGES = [
  'FREE SHIPPING ON ALL RETAIL ORDERS ABOVE ₹1,499',
  'NEW SEASON DROPS: 240–420 GSM COMBED COTTON & FLEECE',
  'CUSTOM PRINTING & BULK WHOLESALE STUDIO AVAILABLE',
];

export const CATEGORY_CARDS = [
  {
    label: 'T-Shirts',
    subtitle: '210–260 GSM Cotton',
    image: '/assets/products/t-shirt/01_classic_crew_neck_white/01_front_view.jpg',
    alt: 'White classic crew neck cotton T-shirt',
    path: '/shop?category=T-Shirts',
  },
  {
    label: 'Polo T-Shirts',
    subtitle: 'Piqué & Active Knit',
    image: '/assets/products/t-shirt/03_premium_polo_navy/01_front_view.jpg',
    alt: 'Navy blue premium piqué cotton polo T-shirt',
    path: '/shop?category=Polo+T-Shirts',
  },
  {
    label: 'Hoodies',
    subtitle: '380–420 GSM Fleece',
    image: '/assets/products/420-gsm-heavyweight-studio-hoodie/front.jpg',
    alt: 'Charcoal black oversized heavyweight fleece pullover hoodie',
    path: '/shop?category=Hoodies',
  },
  {
    label: 'Sweatshirts',
    subtitle: '340–360 GSM Terry',
    image: 'https://images.unsplash.com/photo-1614975059251-992f11792b9f?auto=format&fit=crop&w=600&q=80',
    alt: 'Black oversized crew neck sweatshirt with chest graphic',
    path: '/shop?category=Sweatshirts',
  },
  {
    label: 'Track Pants',
    subtitle: '320 GSM Interlock',
    image: 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&w=600&q=80',
    alt: 'Dark olive tapered interlock track pants',
    path: '/shop?category=Track+Pants',
  },
  {
    label: 'Shorts',
    subtitle: '300 GSM Lounge',
    image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=600&q=80',
    alt: 'Shorts category preview',
    path: '/shop?category=Shorts',
  },
  {
    label: 'Activewear',
    subtitle: '155–165 GSM Dry-Fit',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=600&q=80',
    alt: 'Activewear performance training category',
    path: '/shop?category=Activewear',
  },
];

export const FEATURED_CAMPAIGN = {
  eyebrow: 'FEATURED COLLECTION',
  title: 'Express Yourself. Wear Your Identity.',
  description:
    'Discover structured 240–420 GSM cotton essentials, drop-shoulder streetwear cuts, and brushed fleece engineered to hold shape across every rotation.',
  image: '/assets/campaigns/hero-editorial.jpg',
  alt: 'Color Nova featured editorial apparel campaign',
  primaryCta: { label: 'Explore the Collection', to: '/collections' },
  secondaryCta: { label: 'Shop Streetwear', to: '/shop?collection=Streetwear' },
};

export const STYLE_STORIES = [
  {
    id: 'style-streetwear',
    title: 'Streetwear',
    description: 'Boxy 260–420 GSM drop-shoulder tees and heavyweight fleece built with architectural drape.',
    image: '/assets/products/t-shirts/model-back.webp',
    alt: 'Charcoal black oversized drop-shoulder streetwear T-shirt',
    path: '/shop?collection=Streetwear',
    span: 'md:col-span-7',
  },
  {
    id: 'style-essentials',
    title: 'Everyday Essentials',
    description: 'Clean combed cotton tees, piqué polos, and tapered track pants made for daily wear.',
    image: '/assets/campaigns/colour-mood-lavender.jpg',
    alt: 'Color Nova everyday essentials editorial look',
    path: '/shop?collection=Essentials',
    span: 'md:col-span-5',
  },
  {
    id: 'style-relaxed',
    title: 'Relaxed Fits',
    description: 'Easy proportions across yarn-dyed striped tees, lounge layers, and breathable knits.',
    image: '/assets/products/t-shirts/model-editorial.webp',
    alt: 'White and navy horizontal striped relaxed fit cotton T-shirt',
    path: '/shop?fit=Relaxed',
    span: 'md:col-span-5',
  },
  {
    id: 'style-graphic',
    title: 'Graphic Prints',
    description: 'Statement screen prints and chain-stitched chest details crafted on substantial jersey.',
    image: 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=900&q=80',
    alt: 'Black graphic print crew neck T-shirt',
    path: '/shop?pattern=Printed',
    span: 'md:col-span-7',
  },
];

export const SHOP_THE_LOOK = {
  eyebrow: 'COMPLETE YOUR LOOK',
  title: 'One Look. Multiple Possibilities.',
  description:
    'Coordinated silhouettes designed to pair effortlessly—shop individual pieces or add the complete look straight to your bag.',
  heroImage: '/assets/campaigns/posters/poster-wear-the-difference.jpg',
  heroAlt: 'Coordinated Color Nova streetwear outfit',
  productIds: ['ka-020', 'ka-015', 'ka-010'],
};

export const BRAND_STORY = {
  eyebrow: 'OUR PHILOSOPHY',
  title: 'More Than Just Apparel.',
  paragraphs: [
    'Color Nova was built around a simple conviction: everyday garments should feel intentional, hold their structure, and give you room to express your own identity.',
    'From 240 GSM combed cotton crew necks to 420 GSM brushed fleece hoodies and custom studio printing, every piece is specified for clarity of fit, color, and lasting wear.',
  ],
  image: '/assets/campaigns/posters/poster-colour-mood-drop.jpg',
  alt: 'Color Nova brand philosophy editorial poster',
  cta: { label: 'Read Our Story', to: '/about' },
};

export const STYLE_GALLERY_ITEMS = [
  {
    id: 'gal-1',
    label: 'Heavyweight Drop-Shoulder',
    image: '/assets/products/t-shirts/model-back.webp',
    alt: 'Oversized charcoal black cotton T-shirt back view',
    to: '/product/heavy-drop-shoulder-oversized-tee',
  },
  {
    id: 'gal-2',
    label: 'Studio Essentials',
    image: '/assets/campaigns/colour-mood-lavender.jpg',
    alt: 'Color Nova studio essentials campaign photo',
    to: '/shop?collection=Essentials',
  },
  {
    id: 'gal-3',
    label: 'Breton Stripes',
    image: '/assets/products/t-shirts/model-editorial.webp',
    alt: 'White and navy striped relaxed fit T-shirt',
    to: '/product/breton-yarn-dyed-striped-tee',
  },
  {
    id: 'gal-4',
    label: 'Fabric Detail',
    image: '/assets/campaigns/fabric-cotton-macro.jpg',
    alt: 'Macro view of combed cotton knit texture',
    to: '/shop?fabric=Cotton',
  },
  {
    id: 'gal-5',
    label: 'Wear The Difference',
    image: '/assets/campaigns/posters/poster-wear-the-difference.jpg',
    alt: 'Wear the Difference campaign visual',
    to: '/collections',
  },
  {
    id: 'gal-6',
    label: 'Slub Henley Layer',
    image: '/assets/products/t-shirts/model-detail.webp',
    alt: 'Dark navy full sleeve slub cotton Henley',
    to: '/product/slub-cotton-full-sleeve-henley',
  },
];
