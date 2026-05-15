// Curated dummy product catalog. Images are loaded from Unsplash (CDN,
// hot-linked). Prices in USD. Ratings/reviews are illustrative.

export const categories = [
  { slug: 'all', label: 'Everything' },
  { slug: 'tech', label: 'Tech' },
  { slug: 'audio', label: 'Audio' },
  { slug: 'home', label: 'Home' },
  { slug: 'wearables', label: 'Wearables' },
  { slug: 'office', label: 'Office' },
  { slug: 'accessories', label: 'Accessories' },
]

export const products = [
  {
    id: 'p-aurora-headphones',
    title: 'Aurora Wireless Headphones',
    brand: 'Lumen Audio',
    category: 'audio',
    price: 249.0,
    oldPrice: 299.0,
    rating: 4.8,
    reviews: 1284,
    badge: 'Best Seller',
    accent: 'from-ink-100 to-ink-200',
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=70',
    gallery: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=70',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=1200&q=70',
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=1200&q=70',
    ],
    description:
      'Studio-grade over-ear headphones tuned for warm mids and crisp highs, with 40 hours of battery life and adaptive noise cancellation.',
    features: [
      'Adaptive ANC with transparency mode',
      '40h battery, USB-C fast charge',
      'Bluetooth 5.3 multipoint',
      'Recycled aluminum frame',
    ],
    inStock: true,
  },
  {
    id: 'p-nimbus-speaker',
    title: 'Nimbus Portable Speaker',
    brand: 'Lumen Audio',
    category: 'audio',
    price: 129.0,
    rating: 4.6,
    reviews: 612,
    badge: 'New',
    accent: 'from-ink-100 to-ink-200',
    image:
      'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=1200&q=70',
    gallery: [
      'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=1200&q=70',
      'https://images.unsplash.com/photo-1543512214-318c7553f230?auto=format&fit=crop&w=1200&q=70',
    ],
    description:
      'A pocket-sized speaker with 360° sound, IP67 protection, and a 24-hour battery that turns any space into a listening room.',
    features: ['360° spatial audio', 'IP67 dust & water', '24h battery', 'Pair 100+ speakers'],
    inStock: true,
  },
  {
    id: 'p-helio-camera',
    title: 'Helio Mirrorless Camera',
    brand: 'Aperture',
    category: 'tech',
    price: 1499.0,
    rating: 4.9,
    reviews: 287,
    badge: 'Editor’s Pick',
    accent: 'from-ink-100 to-ink-200',
    image:
      'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=1200&q=70',
    gallery: [
      'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=1200&q=70',
      'https://images.unsplash.com/photo-1606983340126-99ab8032c8a5?auto=format&fit=crop&w=1200&q=70',
      'https://images.unsplash.com/photo-1606986628253-49e76b0a5b34?auto=format&fit=crop&w=1200&q=70',
    ],
    description:
      'A 24MP full-frame sensor in a weather-sealed body. 6K open-gate video, in-body stabilization, and the simplest menus you’ll ever use.',
    features: ['24MP full-frame', '6K open-gate', 'IBIS 5-axis', 'Weather sealed'],
    inStock: true,
  },
  {
    id: 'p-kepler-lamp',
    title: 'Kepler Smart Desk Lamp',
    brand: 'Aperture',
    category: 'home',
    price: 89.0,
    oldPrice: 119.0,
    rating: 4.7,
    reviews: 904,
    badge: 'Save 25%',
    accent: 'from-ink-100 to-ink-200',
    image:
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1200&q=70',
    gallery: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1200&q=70',
      'https://images.unsplash.com/photo-1513506003901-1e6a229e3d15?auto=format&fit=crop&w=1200&q=70',
    ],
    description:
      'A sculptural task lamp with tunable white temperature, ambient presets, and a brushed-aluminum base that disappears on your desk.',
    features: ['1800–6500K tuning', 'Touch ambient presets', 'USB-C pass-through', 'Brushed aluminum'],
    inStock: true,
  },
  {
    id: 'p-orbit-watch',
    title: 'Orbit Sport Smartwatch',
    brand: 'Lumen Wear',
    category: 'wearables',
    price: 219.0,
    rating: 4.5,
    reviews: 1732,
    accent: 'from-ink-100 to-ink-200',
    image:
      'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=1200&q=70',
    gallery: [
      'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=1200&q=70',
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=70',
    ],
    description:
      'A featherweight sport watch with dual-band GPS, AMOLED display, and a 14-day battery that keeps up with everything you do.',
    features: ['Dual-band GPS', 'AMOLED always-on', '14-day battery', 'ECG + SpO2'],
    inStock: true,
  },
  {
    id: 'p-vault-backpack',
    title: 'Vault Everyday Backpack',
    brand: 'Field & Co.',
    category: 'accessories',
    price: 159.0,
    rating: 4.7,
    reviews: 521,
    badge: 'Limited',
    accent: 'from-ink-100 to-ink-200',
    image:
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=70',
    gallery: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=70',
      'https://images.unsplash.com/photo-1581605405669-fcdf81165afa?auto=format&fit=crop&w=1200&q=70',
    ],
    description:
      'A 22L backpack made from recycled sailcloth. Magnetic closures, a padded laptop sleeve, and pockets that actually fit what you carry.',
    features: ['22L / 16" laptop', 'Magnetic Fidlock', 'Recycled sailcloth', 'Lifetime repair'],
    inStock: true,
  },
  {
    id: 'p-quill-keyboard',
    title: 'Quill Mechanical Keyboard',
    brand: 'Field & Co.',
    category: 'office',
    price: 179.0,
    rating: 4.8,
    reviews: 446,
    accent: 'from-ink-100 to-ink-200',
    image:
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1200&q=70',
    gallery: [
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1200&q=70',
      'https://images.unsplash.com/photo-1595044426077-8d3e2d00206b?auto=format&fit=crop&w=1200&q=70',
    ],
    description:
      'A 75% low-profile mechanical with hot-swappable switches, lubricated stabilizers, and a CNC aluminum case that weighs like a tool.',
    features: ['Hot-swap MX', 'Gasket mount', 'CNC aluminum', 'QMK/VIA firmware'],
    inStock: true,
  },
  {
    id: 'p-ember-mug',
    title: 'Ember Temperature Mug',
    brand: 'Lumen Home',
    category: 'home',
    price: 149.0,
    oldPrice: 179.0,
    rating: 4.4,
    reviews: 1190,
    badge: 'Cozy',
    accent: 'from-ink-100 to-ink-200',
    image:
      'https://images.unsplash.com/photo-1517256064527-09c73fc73c38?auto=format&fit=crop&w=1200&q=70',
    gallery: [
      'https://images.unsplash.com/photo-1517256064527-09c73fc73c38?auto=format&fit=crop&w=1200&q=70',
      'https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=1200&q=70',
    ],
    description:
      'Keeps coffee at exactly the temperature you set — from 120° to 145° — for up to 90 minutes on a single charge.',
    features: ['120°–145° range', '90 min battery', 'App presets', 'Hand-wash safe'],
    inStock: true,
  },
  {
    id: 'p-monolith-monitor',
    title: 'Monolith 4K Display 27"',
    brand: 'Aperture',
    category: 'tech',
    price: 699.0,
    rating: 4.6,
    reviews: 318,
    accent: 'from-ink-100 to-ink-200',
    image:
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=1200&q=70',
    gallery: [
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=1200&q=70',
      'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=1200&q=70',
    ],
    description:
      'A reference-grade 27" 4K IPS display with 99% DCI-P3, USB-C 90W power, and a calibration report in every box.',
    features: ['4K IPS', '99% DCI-P3', 'USB-C 90W PD', 'Factory calibrated'],
    inStock: true,
  },
  {
    id: 'p-solace-chaise',
    title: 'Solace Lounge Chair',
    brand: 'Field & Co.',
    category: 'home',
    price: 689.0,
    rating: 4.7,
    reviews: 92,
    badge: 'Editor’s Pick',
    accent: 'from-ink-100 to-ink-200',
    image:
      'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1200&q=70',
    gallery: [
      'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1200&q=70',
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=70',
    ],
    description:
      'A mid-century inspired lounge chair with a hand-tufted bouclé seat and a steam-bent oak frame.',
    features: ['Steam-bent oak', 'Bouclé upholstery', 'Hand-tufted', '5-yr warranty'],
    inStock: true,
  },
  {
    id: 'p-axiom-tablet',
    title: 'Axiom Drawing Tablet 12"',
    brand: 'Lumen Tech',
    category: 'tech',
    price: 329.0,
    rating: 4.5,
    reviews: 274,
    accent: 'from-ink-100 to-ink-200',
    image:
      'https://images.unsplash.com/photo-1542652694-40abf526446e?auto=format&fit=crop&w=1200&q=70',
    gallery: [
      'https://images.unsplash.com/photo-1542652694-40abf526446e?auto=format&fit=crop&w=1200&q=70',
      'https://images.unsplash.com/photo-1581349437898-cebbe9831942?auto=format&fit=crop&w=1200&q=70',
    ],
    description:
      'A paper-feel 12" drawing tablet with 8192 pressure levels, tilt support, and single-cable USB-C.',
    features: ['8192 pressure', '60° tilt', 'Paper-feel surface', 'USB-C single cable'],
    inStock: true,
  },
  {
    id: 'p-pulse-buds',
    title: 'Pulse Earbuds Pro',
    brand: 'Lumen Audio',
    category: 'audio',
    price: 199.0,
    oldPrice: 229.0,
    rating: 4.4,
    reviews: 2041,
    badge: 'Top Rated',
    accent: 'from-ink-100 to-ink-200',
    image:
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=1200&q=70',
    gallery: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=1200&q=70',
      'https://images.unsplash.com/photo-1606220588913-b8a189bc8e6d?auto=format&fit=crop&w=1200&q=70',
    ],
    description:
      'Buds that disappear in your ear. Hybrid ANC, 8h + 24h with the case, and the smallest touch controls in the category.',
    features: ['Hybrid ANC', '8h + 24h case', 'IPX4', 'Wireless charging'],
    inStock: true,
  },
]

export function getProduct(id) {
  return products.find((p) => p.id === id)
}

export function getProductsByCategory(slug) {
  if (!slug || slug === 'all') return products
  return products.filter((p) => p.category === slug)
}

export function getFeatured(limit = 8) {
  return products.slice(0, limit)
}
