/**
 * IRINAVE WEAVERS — HANDLOOM PRODUCT CATALOG
 * =========================================================================
 * Categories (strictly 3 as designed for the Irinave Exhibition Kiosk):
 *   1. 'mundu' -> Kerala Mundu (Lower-body AR projection: Waist -> Ankles)
 *   2. 'saree' -> Handloom Sarees (Full-body AR projection: Shoulders -> Waist -> Ankles)
 *   3. 'shirt' -> Handloom Shirts (Upper-body AR projection: Shoulders -> Hips + Sleeves)
 *
 * HOW TO ADD YOUR OWN PRODUCT PHOTOS LATER:
 *   1. Place your front-facing garment photo (white/plain background) in `public/garments/`
 *   2. Add a new object to `IRINAVE_PRODUCTS` below with `category: 'mundu' | 'saree' | 'shirt'`
 *      and `src: '/garments/your-photo.jpg'`.
 *   3. The kiosk automatically removes the background & calibrates the AR mesh!
 */

import { instantLightBgCutout, applyFabricTintFilter } from '../utils/lightCutout';

export const PRODUCT_CATEGORIES = [
  {
    id: 'all',
    label: 'All Weaves',
    malayalam: 'എല്ലാ നെയ്ത്തുകളും',
  },
  {
    id: 'mundu',
    label: 'Kerala Mundu',
    malayalam: 'കേരള മുണ്ട്',
    distanceHint: 'Stand 2m back so your waist & legs are visible',
  },
  {
    id: 'saree',
    label: 'Handloom Sarees',
    malayalam: 'കൈത്തറി സാരി',
    distanceHint: 'Stand 2.2m back for full-length saree drape',
  },
  {
    id: 'shirt',
    label: 'Handloom Shirts',
    malayalam: 'കൈത്തറി ഷർട്ട്',
    distanceHint: 'Stand 1.2m back so shoulders & torso are centered',
  },
];

export const WEBSITE_PRODUCTS_BASE = 'https://irinaveweaverswebsite.vercel.app/products';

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
    tag: 'SIGNATURE KASAVU',
    price: '₹1,450',
    loomHours: '14 hrs on pit-loom',
    defaultFit: 'full',
    src: '/garments/mundu-kasavu.jpg',
    tint: null,
  },
  {
    id: 'mundu-festive-double',
    websiteId: 'iw-mundu-02',
    websiteUrl: `${WEBSITE_PRODUCTS_BASE}?highlight=iw-mundu-02`,
    qrUrl: '/qr/iw-mundu-02.png',
    category: 'mundu',
    name: 'Festive Tissue Kasavu Double Mundu',
    weave: 'Fine 80s Count Cotton • Antique Gold Border',
    tag: 'FESTIVE EDITION',
    price: '₹1,950',
    loomHours: '18 hrs on pit-loom',
    defaultFit: 'full',
    src: '/garments/mundu-kasavu.jpg',
    tint: { filter: 'sepia(24%) saturate(135%) brightness(101%) contrast(103%)' },
  },
  {
    id: 'mundu-kara-maroon',
    websiteId: 'iw-mundu-03',
    websiteUrl: `${WEBSITE_PRODUCTS_BASE}?highlight=iw-mundu-03`,
    qrUrl: '/qr/iw-mundu-03.png',
    category: 'mundu',
    name: 'Irinave Maroon Kara Mundu',
    weave: 'Unbleached Cotton • Woven Maroon & Gold Kara',
    tag: 'TRADITIONAL KARA',
    price: '₹1,280',
    loomHours: '12 hrs on pit-loom',
    defaultFit: 'full',
    src: '/garments/mundu-kasavu.jpg',
    tint: { filter: 'hue-rotate(-26deg) saturate(145%) contrast(104%)' },
  },
  {
    id: 'mundu-charcoal-border',
    websiteId: 'iw-mundu-04',
    websiteUrl: `${WEBSITE_PRODUCTS_BASE}?highlight=iw-mundu-04`,
    qrUrl: '/qr/iw-mundu-04.png',
    category: 'mundu',
    name: 'Kora Grey & Charcoal Border Mundu',
    weave: 'Natural Kora Cotton • Minimalist Loom Edge',
    tag: 'CONTEMPORARY',
    price: '₹1,320',
    loomHours: '11 hrs on pit-loom',
    defaultFit: 'folded',
    src: '/garments/mundu-kasavu.jpg',
    tint: { filter: 'grayscale(78%) contrast(106%) brightness(98%)' },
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
    tag: 'NATURAL DYE',
    price: '₹3,250',
    loomHours: '32 hrs on pit-loom',
    defaultFit: 'classic',
    src: '/garments/saree-terracotta.jpg',
    tint: null,
  },
  {
    id: 'saree-kasavu-heritage',
    websiteId: 'iw-saree-02',
    websiteUrl: `${WEBSITE_PRODUCTS_BASE}?highlight=iw-saree-02`,
    qrUrl: '/qr/iw-saree-02.png',
    category: 'saree',
    name: 'Irinave Kasavu Heritage Saree',
    weave: 'Unbleached Ivory Cotton • Pure Gold Pallu',
    tag: 'SIGNATURE KASAVU',
    price: '₹3,850',
    loomHours: '36 hrs on pit-loom',
    defaultFit: 'classic',
    src: '/garments/saree-kasavu.jpg',
    fallbackSrc: '/garments/saree-terracotta.jpg',
    fallbackTint: { filter: 'hue-rotate(36deg) saturate(78%) brightness(112%)' },
    tint: null,
  },
  {
    id: 'saree-indigo-loom',
    websiteId: 'iw-saree-03',
    websiteUrl: `${WEBSITE_PRODUCTS_BASE}?highlight=iw-saree-03`,
    qrUrl: '/qr/iw-saree-03.png',
    category: 'saree',
    name: 'Neela Indigo Handloom Saree',
    weave: 'Vat-Dyed Indigo Cotton • Woven Pallu Stripes',
    tag: 'BOTANICAL INDIGO',
    price: '₹3,400',
    loomHours: '30 hrs on pit-loom',
    defaultFit: 'classic',
    src: '/garments/saree-terracotta.jpg',
    tint: { filter: 'hue-rotate(195deg) saturate(92%) brightness(94%) contrast(105%)' },
  },
  {
    id: 'saree-olive-forest',
    websiteId: 'iw-saree-04',
    websiteUrl: `${WEBSITE_PRODUCTS_BASE}?highlight=iw-saree-04`,
    qrUrl: '/qr/iw-saree-04.png',
    category: 'saree',
    name: 'Malabar Moss & Ivory Saree',
    weave: 'Organic Slub Cotton • Botanical Green Border',
    tag: 'EARTH PALETTE',
    price: '₹3,150',
    loomHours: '28 hrs on pit-loom',
    defaultFit: 'classic',
    src: '/garments/saree-terracotta.jpg',
    tint: { filter: 'hue-rotate(78deg) saturate(80%) brightness(97%) contrast(104%)' },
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
    tag: 'BESTSELLER',
    price: '₹1,650',
    loomHours: '10 hrs on pit-loom',
    defaultFit: 'regular',
    src: '/garments/shirt-indigo.jpg',
    tint: null,
  },
  {
    id: 'shirt-kasavu-ivory',
    websiteId: 'iw-shirt-02',
    websiteUrl: `${WEBSITE_PRODUCTS_BASE}?highlight=iw-shirt-02`,
    qrUrl: '/qr/iw-shirt-02.png',
    category: 'shirt',
    name: 'Kasavu Trim Off-White Shirt',
    weave: 'Unbleached Kora Cotton • Gold Placket Trim',
    tag: 'FESTIVE WEAR',
    price: '₹1,780',
    loomHours: '12 hrs on pit-loom',
    defaultFit: 'regular',
    src: '/garments/shirt-indigo.jpg',
    tint: { filter: 'grayscale(100%) brightness(195%) sepia(24%) contrast(88%)' },
  },
  {
    id: 'shirt-terracotta-loom',
    websiteId: 'iw-shirt-03',
    websiteUrl: `${WEBSITE_PRODUCTS_BASE}?highlight=iw-shirt-03`,
    qrUrl: '/qr/iw-shirt-03.png',
    category: 'shirt',
    name: 'Laterite Terracotta Loom Shirt',
    weave: 'Breathable Malabar Cotton • Earth Weave',
    tag: 'NATURAL DYE',
    price: '₹1,590',
    loomHours: '10 hrs on pit-loom',
    defaultFit: 'regular',
    src: '/garments/shirt-indigo.jpg',
    tint: { filter: 'hue-rotate(148deg) saturate(92%) brightness(108%) contrast(102%)' },
  },
  {
    id: 'shirt-forest-slate',
    websiteId: 'iw-shirt-04',
    websiteUrl: `${WEBSITE_PRODUCTS_BASE}?highlight=iw-shirt-04`,
    qrUrl: '/qr/iw-shirt-04.png',
    category: 'shirt',
    name: 'Malabar Pine Handloom Shirt',
    weave: 'Handwoven Double-Ply Cotton • Relaxed Cut',
    tag: 'ARTISAN PICK',
    price: '₹1,620',
    loomHours: '11 hrs on pit-loom',
    defaultFit: 'relaxed',
    src: '/garments/shirt-indigo.jpg',
    tint: { filter: 'hue-rotate(-72deg) saturate(76%) brightness(96%) contrast(105%)' },
  },
];

export function getInitialProducts() {
  return IRINAVE_PRODUCTS.map((p) => ({
    ...p,
    frontUrl: p.src,
    needsCutout: true,
  }));
}

let cachedCutoutsPromise = null;

/**
 * Strips pure white backgrounds from all catalog garment photos in parallel
 * (~250ms total) and caches clean transparent PNGs ready for real-time AR warping.
 */
export function loadCutoutProducts() {
  if (cachedCutoutsPromise) return cachedCutoutsPromise;

  cachedCutoutsPromise = (async () => {
    const cutoutCache = {};

    const getCleanBase = async (src) => {
      if (cutoutCache[src]) return cutoutCache[src];
      try {
        cutoutCache[src] = await instantLightBgCutout(src);
        return cutoutCache[src];
      } catch {
        return null;
      }
    };

    const resolved = await Promise.all(
      IRINAVE_PRODUCTS.map(async (item) => {
        let basePng = await getCleanBase(item.src);
        let activeTint = item.tint;

        if (!basePng && item.fallbackSrc) {
          basePng = await getCleanBase(item.fallbackSrc);
          activeTint = item.fallbackTint || item.tint;
        }

        let frontUrl = basePng || item.fallbackSrc || item.src;
        if (basePng && activeTint?.filter) {
          try {
            frontUrl = await applyFabricTintFilter(basePng, activeTint.filter);
          } catch {
            // keep basePng
          }
        }

        return {
          ...item,
          frontUrl,
          needsCutout: false,
        };
      })
    );

    return resolved;
  })();

  return cachedCutoutsPromise;
}
