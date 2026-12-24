/**
 * Centralized Navigation Configuration — COLOR NOVA
 */
export const navigationConfig = {
  primaryLinks: [
    { label: 'Home', path: '/' },
    { label: 'Shop', path: '/shop', hasMegaMenu: true },
    { label: 'New Arrivals', path: '/shop?sort=newest' },
    { label: 'Collections', path: '/collections', hasMegaMenu: true },
    { label: 'Wholesale', path: '/wholesale' },
    { label: 'About', path: '/about' },
  ],
  megaMenu: {
    categories: [
      {
        title: 'Tees & Polos',
        items: [
          { label: 'All T-Shirts', path: '/shop?category=T-Shirts' },
          { label: 'Basic Cotton Tees', path: '/shop?category=T-Shirts&pattern=Solid' },
          { label: 'Printed & Graphic Tees', path: '/shop?category=T-Shirts&pattern=Printed' },
          { label: 'Striped & Henley Tees', path: '/shop?category=T-Shirts&neckType=Henley' },
          { label: 'Full & Half Sleeve Tees', path: '/shop?category=T-Shirts&sleeve=Full+Sleeve' },
          { label: 'Cotton Polo T-Shirts', path: '/shop?category=Polo+T-Shirts' },
          { label: 'Zipper & Active Polos', path: '/shop?category=Polo+T-Shirts&fabric=Polyester' },
        ],
      },
      {
        title: 'Fleece & Layers',
        items: [
          { label: 'Heavyweight Hoodies', path: '/shop?category=Hoodies' },
          { label: 'French Terry Sweatshirts', path: '/shop?category=Sweatshirts' },
          { label: 'Oversized Street Layers', path: '/shop?fit=Oversized' },
        ],
      },
      {
        title: 'Bottoms & Active',
        items: [
          { label: 'Utility & Lounge Shorts', path: '/shop?category=Shorts' },
          { label: 'Tapered Track Pants', path: '/shop?category=Track+Pants' },
          { label: 'Activewear Studio', path: '/shop?category=Activewear' },
        ],
      },
    ],
    featuredCollections: [
      {
        title: '240 GSM Core Essentials',
        subtitle: 'Combed ring-spun cotton',
        path: '/shop?collection=Essentials',
      },
      {
        title: 'B2B Wholesale Studio',
        subtitle: 'Bulk orders & custom options',
        path: '/wholesale',
      },
    ],
  },
  footerGroups: [
    {
      title: 'SHOP',
      links: [
        { label: 'All Products', path: '/shop' },
        { label: 'Collections', path: '/collections' },
        { label: 'New Arrivals', path: '/shop?sort=newest' },
      ],
    },
    {
      title: 'SUPPORT',
      links: [
        { label: 'FAQ', path: '/about#policies' },
        { label: 'Shipping', path: '/about#policies' },
        { label: 'Returns', path: '/about#policies' },
      ],
    },
    {
      title: 'ABOUT',
      links: [
        { label: 'Our Story', path: '/about' },
        { label: 'Sustainability', path: '/about#policies' },
        { label: 'Contact Us', path: '/contact' },
      ],
    },
  ],
};
