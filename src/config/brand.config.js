/**
 * Centralized Brand Identity Configuration — COLOR NOVA
 * Replace values here to rebrand the entire storefront without editing components.
 */
export const brandConfig = {
  name: 'COLOR NOVA',
  shortName: 'COLOR NOVA',
  siteUrl: (import.meta.env?.VITE_SITE_URL || 'https://colornova.bizlinkmini.com').replace(/\/+$/, ''),
  defaultOgImage: '/assets/brand/colornova-og-image.jpg',
  tagline: 'WEAR THE DIFFERENCE.',
  primaryMessage: 'EXPLORE YOUR STYLE.',
  subTagline: 'Contemporary apparel engineered in combed cotton, heavyweight fleece, and technical jersey.',
  logo: {
    type: 'image',
    primaryText: 'COLOR NOVA',
    withTextSrc: '/logo/logo-withtext.png',
    iconOnlySrc: '/logo/main%20logo.png',
    markSymbol: '//',
  },
  favicon: '/logo/main%20logo.png',
  currency: {
    code: 'INR',
    symbol: '₹',
    locale: 'en-IN',
  },
  contact: {
    email: 'studio@colornova.demo',
    wholesaleEmail: 'b2b@colornova.demo',
    phone: '+91 80 4123 8890',
    whatsapp: '+91 98450 11223',
    address: '42 Industrial Design District, Indiranagar, Bengaluru 560038',
    hours: 'Mon – Sat, 10:00 AM – 7:00 PM IST',
  },
  social: [
    { label: 'Instagram', handle: '@colornova.official', href: '#instagram' },
    { label: 'LinkedIn', handle: 'COLOR NOVA Studio', href: '#linkedin' },
    { label: 'Pinterest', handle: 'COLOR NOVA Lookbook', href: '#pinterest' },
    { label: 'YouTube', handle: 'COLOR NOVA Film', href: '#youtube' },
  ],
  legal: {
    companyName: 'COLOR NOVA Apparels Pvt. Ltd.',
    copyrightYear: '2026',
    demoNotice: 'Interactive Retail & Wholesale Demo — No real payments processed.',
  },
};
