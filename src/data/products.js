/**
 * IRINAV WEAVERS — HANDLOOM PRODUCT CATALOG
 * Strictly 3 handloom categories: Kerala Mundu, Handloom Sarees, Handloom Shirts.
 * Each product uses its own pre-rendered transparent PNG so colors render identically
 * across Safari, iPad, iPhone, and Chrome with instant load time.
 */

export const WEBSITE_PRODUCTS_BASE = 'https://irinaveweaverswebsite.vercel.app/products';

export const PRODUCT_CATEGORIES = [
  { id: 'all', label: 'All Weaves', malayalam: 'എല്ലാ നെയ്ത്തുകളും' },
  {
    id: 'mundu',
    label: 'Kerala Mundu',
    malayalam: 'കേരള മുണ്ട്',
    distanceHint: 'Stand 5–6 feet back so your waist & legs are visible',
  },
  {
    id: 'saree',
    label: 'Handloom Sarees',
    malayalam: 'കൈത്തറി സാരി',
    distanceHint: 'Stand 5–6 feet back for full-length saree drape',
  },
  {
    id: 'shirt',
    label: 'Handloom Shirts',
    malayalam: 'കൈത്തറി ഷർട്ട്',
    distanceHint: 'Stand 3–4 feet back so shoulders & torso are centered',
  },
];

export const IRINAVE_PRODUCTS = [
  // ─── KERALA MUNDU ──────────────────────────────────────────────────────
  {
    id: 'mundu-kasavu-gold',
    websiteId: 'iw-mundu-01',
    websiteUrl: `${WEBSITE_PRODUCTS_BASE}?highlight=iw-mundu-01`,
    qrUrl: '/qr/iw-mundu-01.png',
    category: 'mundu',
    name: 'Classic Kasavu Gold Mundu',
    weave: '100% Unbleached Cotton • 2" Zari Kara',
    price: '₹1,450',
    loomHours: '14 hrs on pit-loom',
    defaultFit: 'full',
    src: '/garments/01-mundu-classic-kasavu-gold.png',
  },
  {
    id: 'mundu-festive-double',
    websiteId: 'iw-mundu-02',
    websiteUrl: `${WEBSITE_PRODUCTS_BASE}?highlight=iw-mundu-02`,
    qrUrl: '/qr/iw-mundu-02.png',
    category: 'mundu',
    name: 'Festive Tissue Kasavu Double Mundu',
    weave: 'Fine 80s Count Cotton • Antique Gold Border',
    price: '₹1,950',
    loomHours: '18 hrs on pit-loom',
    defaultFit: 'full',
    src: '/garments/02-mundu-festive-tissue-kasavu-double.png',
  },
  {
    id: 'mundu-kara-maroon',
    websiteId: 'iw-mundu-03',
    websiteUrl: `${WEBSITE_PRODUCTS_BASE}?highlight=iw-mundu-03`,
    qrUrl: '/qr/iw-mundu-03.png',
    category: 'mundu',
    name: 'Irinave Maroon Kara Mundu',
    weave: 'Unbleached Cotton • Woven Maroon & Gold Kara',
    price: '₹1,280',
    loomHours: '12 hrs on pit-loom',
    defaultFit: 'full',
    src: '/garments/03-mundu-irinave-maroon-kara.png',
  },
  {
    id: 'mundu-charcoal-border',
    websiteId: 'iw-mundu-04',
    websiteUrl: `${WEBSITE_PRODUCTS_BASE}?highlight=iw-mundu-04`,
    qrUrl: '/qr/iw-mundu-04.png',
    category: 'mundu',
    name: 'Kora Grey & Charcoal Border Mundu',
    weave: 'Natural Kora Cotton • Minimalist Loom Edge',
    price: '₹1,320',
    loomHours: '11 hrs on pit-loom',
    defaultFit: 'folded',
    src: '/garments/04-mundu-kora-grey-charcoal-border.png',
  },

  // ─── HANDLOOM SAREES ───────────────────────────────────────────────────
  {
    id: 'saree-terracotta-temple',
    websiteId: 'iw-saree-01',
    websiteUrl: `${WEBSITE_PRODUCTS_BASE}?highlight=iw-saree-01`,
    qrUrl: '/qr/iw-saree-01.png',
    category: 'saree',
    name: 'Terracotta Temple-Border Saree',
    weave: 'Handspun Cotton • Traditional Kovil Border',
    price: '₹3,250',
    loomHours: '32 hrs on pit-loom',
    defaultFit: 'classic',
    src: '/garments/05-saree-terracotta-temple-border.png',
  },
  {
    id: 'saree-kasavu-heritage',
    websiteId: 'iw-saree-02',
    websiteUrl: `${WEBSITE_PRODUCTS_BASE}?highlight=iw-saree-02`,
    qrUrl: '/qr/iw-saree-02.png',
    category: 'saree',
    name: 'Irinave Kasavu Heritage Saree',
    weave: 'Unbleached Ivory Cotton • Pure Gold Pallu',
    price: '₹3,850',
    loomHours: '36 hrs on pit-loom',
    defaultFit: 'classic',
    src: '/garments/06-saree-irinave-kasavu-heritage.png',
  },
  {
    id: 'saree-indigo-loom',
    websiteId: 'iw-saree-03',
    websiteUrl: `${WEBSITE_PRODUCTS_BASE}?highlight=iw-saree-03`,
    qrUrl: '/qr/iw-saree-03.png',
    category: 'saree',
    name: 'Neela Indigo Handloom Saree',
    weave: 'Vat-Dyed Indigo Cotton • Woven Pallu Stripes',
    price: '₹3,400',
    loomHours: '30 hrs on pit-loom',
    defaultFit: 'classic',
    src: '/garments/07-saree-neela-indigo-handloom.png',
  },
  {
    id: 'saree-olive-forest',
    websiteId: 'iw-saree-04',
    websiteUrl: `${WEBSITE_PRODUCTS_BASE}?highlight=iw-saree-04`,
    qrUrl: '/qr/iw-saree-04.png',
    category: 'saree',
    name: 'Malabar Moss & Ivory Saree',
    weave: 'Organic Slub Cotton • Botanical Green Border',
    price: '₹3,150',
    loomHours: '28 hrs on pit-loom',
    defaultFit: 'classic',
    src: '/garments/08-saree-malabar-moss-ivory.png',
  },

  // ─── HANDLOOM SHIRTS ───────────────────────────────────────────────────
  {
    id: 'shirt-natural-indigo',
    websiteId: 'iw-shirt-01',
    websiteUrl: `${WEBSITE_PRODUCTS_BASE}?highlight=iw-shirt-01`,
    qrUrl: '/qr/iw-shirt-01.png',
    category: 'shirt',
    name: 'Natural Indigo Slub Cotton Shirt',
    weave: 'Handwoven 60s Slub • Mandarin Collar',
    price: '₹1,650',
    loomHours: '10 hrs on pit-loom',
    defaultFit: 'regular',
    src: '/garments/09-shirt-natural-indigo-slub.png',
  },
  {
    id: 'shirt-kasavu-ivory',
    websiteId: 'iw-shirt-02',
    websiteUrl: `${WEBSITE_PRODUCTS_BASE}?highlight=iw-shirt-02`,
    qrUrl: '/qr/iw-shirt-02.png',
    category: 'shirt',
    name: 'Kasavu Trim Off-White Shirt',
    weave: 'Unbleached Kora Cotton • Gold Placket Trim',
    price: '₹1,780',
    loomHours: '12 hrs on pit-loom',
    defaultFit: 'regular',
    src: '/garments/10-shirt-kasavu-trim-off-white.png',
  },
  {
    id: 'shirt-terracotta-loom',
    websiteId: 'iw-shirt-03',
    websiteUrl: `${WEBSITE_PRODUCTS_BASE}?highlight=iw-shirt-03`,
    qrUrl: '/qr/iw-shirt-03.png',
    category: 'shirt',
    name: 'Laterite Terracotta Loom Shirt',
    weave: 'Breathable Malabar Cotton • Earth Weave',
    price: '₹1,590',
    loomHours: '10 hrs on pit-loom',
    defaultFit: 'regular',
    src: '/garments/11-shirt-laterite-terracotta-loom.png',
  },
  {
    id: 'shirt-forest-slate',
    websiteId: 'iw-shirt-04',
    websiteUrl: `${WEBSITE_PRODUCTS_BASE}?highlight=iw-shirt-04`,
    qrUrl: '/qr/iw-shirt-04.png',
    category: 'shirt',
    name: 'Malabar Pine Handloom Shirt',
    weave: 'Handwoven Double-Ply Cotton • Relaxed Cut',
    price: '₹1,620',
    loomHours: '11 hrs on pit-loom',
    defaultFit: 'relaxed',
    src: '/garments/12-shirt-malabar-pine-handloom.png',
  },
];

export function getInitialProducts() {
  return IRINAVE_PRODUCTS.map((p) => ({
    ...p,
    frontUrl: p.src,
    needsCutout: false,
  }));
}

export async function loadCutoutProducts() {
  return getInitialProducts();
}
