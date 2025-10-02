export const SITE_CONFIG = {
  name: 'CHRONOS',
  description: "Discover luxury products from various categories and prestigious brands",
  url: 'https://luxe-marketplace.com',
  ogImage: '/images/og-image.jpg',
  author: {
    name: 'LuxeMarket',
    url: 'https://luxe-marketplace.com',
  },
}

export const NAV_ITEMS = [
  {
    title: 'Collections',
    href: '/categories/products',
    description: 'Explore our product collection',
  },
  {
    title: 'Brands',
    href: '/brands',
    description: 'Discover prestigious brands',
  },
  {
    title: 'Sport',
    href: '/categories/sports',
    description: 'Professional sports products',
  },
  {
    title: 'About',
    href: '/about',
    description: 'Learn about our heritage',
  },
]

export const PRICE_RANGES = [
  { label: 'Under $5,000', min: 0, max: 5000 },
  { label: '$5,000 - $10,000', min: 5000, max: 10000 },
  { label: '$10,000 - $25,000', min: 10000, max: 25000 },
  { label: '$25,000 - $50,000', min: 25000, max: 50000 },
  { label: '$50,000+', min: 50000, max: null },
]

export const WATCH_FEATURES = [
  'Automatic',
  'Manual Wind',
  'Chronograph',
  'GMT',
  'Moon Phase',
  'Perpetual Calendar',
  'Tourbillon',
  'Water Resistant',
  'Ceramic Bezel',
  'Titanium Case',
]

export const WATCH_BRANDS = [
  'Rolex',
  'Patek Philippe',
  'Audemars Piguet',
  'Omega',
  'Cartier',
  'Jaeger-LeCoultre',
  'Vacheron Constantin',
  'IWC',
  'Panerai',
  'Tudor',
]
