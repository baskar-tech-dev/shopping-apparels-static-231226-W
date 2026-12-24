/**
 * Editorial Data: Fit Finder, Material Experience, Style Journal
 */

export const FIT_PROFILES = [
  {
    fit: 'Regular',
    title: 'Regular Fit',
    silhouette: 'Balanced shoulder seam, clean chest room, straight side-seam drape.',
    bestFor: 'Classic everyday layering, office-casual polos, and uniform B2B programs.',
    metrics: { shoulder: 'Standard', chest: 'Tailored Room', length: 'Hip-Line' },
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80',
    shopPath: '/shop?fit=Regular',
  },
  {
    fit: 'Oversized',
    title: 'Oversized Fit',
    silhouette: 'Extended drop-shoulder, wider boxy torso, elongated sleeve proportion.',
    bestFor: 'Streetwear silhouettes, 260 GSM tees, and 420 GSM studio hoodies.',
    metrics: { shoulder: 'Dropped +4cm', chest: 'Generous Boxy', length: 'Slightly Long' },
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=700&q=80',
    shopPath: '/shop?fit=Oversized',
  },
  {
    fit: 'Relaxed',
    title: 'Relaxed Fit',
    silhouette: 'Softly eased shoulder with breathable drape and unrestricted movement.',
    bestFor: 'Breton stripes, French terry sweatshirts, and weekend utility shorts.',
    metrics: { shoulder: 'Eased +1.5cm', chest: 'Easy Drape', length: 'Mid-Hip' },
    image: 'https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?auto=format&fit=crop&w=700&q=80',
    shopPath: '/shop?fit=Relaxed',
  },
  {
    fit: 'Slim',
    title: 'Slim Fit',
    silhouette: 'Contoured body line, higher armhole, and tapered hem or leg.',
    bestFor: 'Zipper polos, slub Henleys, tapered track pants, and activewear.',
    metrics: { shoulder: 'Close Cut', chest: 'Contoured', length: 'Clean Trim' },
    image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=700&q=80',
    shopPath: '/shop?fit=Slim',
  },
];

export const MATERIAL_SPECS = [
  {
    id: 'combed-cotton',
    name: '240 GSM Combed Jersey',
    fabric: '100% Ring-Spun Combed Cotton',
    gsm: '240 GSM',
    construction: 'Single jersey knit with enzyme bio-wash and double-needle twin-stitch hem.',
    comfort: 'Zero-sheerness opacity with crisp breathability for tropical & temperate climates.',
    care: 'Cold wash inside out, steam press.',
    image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=800&q=80',
    shopPath: '/shop?fabric=Cotton',
  },
  {
    id: 'heavy-fleece',
    name: '420 GSM Brushed Fleece',
    fabric: 'Cotton-Rich Three-End Fleece',
    gsm: '380–420 GSM',
    construction: 'Dense outer face with lofty brushed interior loops and 2x2 ribbed cuffs.',
    comfort: 'Structured warmth without synthetic stiffness.',
    care: 'Gentle cold cycle, dry flat.',
    image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=800&q=80',
    shopPath: '/shop?fabric=Fleece',
  },
  {
    id: 'pique-knit',
    name: '220 GSM Honeycomb Piqué',
    fabric: '100% Combed Cotton Piqué',
    gsm: '220–230 GSM',
    construction: 'Micro-cellular textured weave with flat-knit collar and reinforced side slits.',
    comfort: 'Elevated airflow and natural collar recovery.',
    care: 'Cold wash, dry flat.',
    image: 'https://images.unsplash.com/photo-1626497764746-6dc36546b388?auto=format&fit=crop&w=800&q=80',
    shopPath: '/shop?category=Polo+T-Shirts',
  },
  {
    id: 'technical-poly',
    name: '155 GSM AeroWeave Mesh',
    fabric: 'Performance Micro-Polyester',
    gsm: '155–175 GSM',
    construction: 'Perforated moisture-wicking knit with flatlock anti-chafe seams.',
    comfort: 'Rapid sweat dispersion and featherlight 4-way mobility.',
    care: 'Cold wash, quick hang dry.',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=80',
    shopPath: '/shop?fabric=Polyester',
  },
];

export const STYLE_JOURNAL_LOOKS = [
  {
    id: 'look-01',
    title: 'Monochrome Studio Uniform',
    season: 'All-Season Rotation',
    description: '240 GSM Combed Basic Tee paired with Tapered Interlock Track Pants for effortless studio-to-street proportions.',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80',
    productIds: ['ka-001', 'ka-015'],
    shopPath: '/shop?collection=Essentials',
  },
  {
    id: 'look-02',
    title: 'Heavyweight Fleece Layering',
    season: 'Autumn / Winter',
    description: '420 GSM Studio Hoodie layered over a relaxed Breton tee, balanced with Utility Terry Shorts.',
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=80',
    productIds: ['ka-010', 'ka-014'],
    shopPath: '/shop?collection=Streetwear',
  },
  {
    id: 'look-03',
    title: 'Smart-Casual Collar Edit',
    season: 'Work & Weekend',
    description: 'Matte Zipper Collar Polo styled cleanly for modern hospitality, creative offices, and travel.',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=80',
    productIds: ['ka-008', 'ka-006'],
    shopPath: '/shop?category=Polo+T-Shirts',
  },
];
