/* ==========================================================================
   KINETIQ — catalogue, config and helpers
   ========================================================================== */

/* TODO: replace with the real WhatsApp business number (country code + number, no "+") */
export const IST_PHONE = '919876543210';

export const WA = (text = '') =>
  `mailto:hello@indiastoretech.com?subject=${encodeURIComponent('3D Demo Website')}&body=${encodeURIComponent(text)}`;

export const MSG_IST =
  'Hi IndiaStoreTech! I saw the Kinetiq 3D shop demo and I want a 3D website like this for my store.';

export const MSG_GENERAL =
  'Hi Kinetiq! I have a question about your products.';

export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

export const reduceMotion = () =>
  Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

export const escapeHTML = (v = '') =>
  String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export const fmtINR = (n) => '₹' + Math.round(Number(n) || 0).toLocaleString('en-IN');

export const pctOff = (price, mrp) => Math.round((1 - price / mrp) * 100);

let toastTimer = 0;
export function toast(msg, ms = 2800) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('is-shown');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('is-shown'), ms);
}

/* --------------------------------------------------------------------------
   Store rules
   -------------------------------------------------------------------------- */
export const PROMO = { code: 'VOLT15', pct: 15, label: '15% off sitewide' };
export const FREE_SHIP_AT = 2999;
export const SHIP_FEE = 99;

export const CATEGORIES = [
  { id: 'all', label: 'All drops' },
  { id: 'wearables', label: 'Wearables' },
  { id: 'audio', label: 'Audio' },
  { id: 'footwear', label: 'Footwear' },
  { id: 'essentials', label: 'Essentials' },
];

export const LIGHTS = [
  { id: 'studio', label: 'Studio' },
  { id: 'neon', label: 'Neon' },
  { id: 'sunset', label: 'Sunset' },
];

export const FLASH = {
  productId: 'pulse-pro',
  total: 50,
  claimed: 37,
  ends: 'midnight',
};

/* --------------------------------------------------------------------------
   Catalogue
   - `model` marks products that have a live Three.js model in the hero stage.
   - `hex` values drive the 3D materials; `swatch` is the UI dot.
   -------------------------------------------------------------------------- */
export const PRODUCTS = [
  {
    id: 'aero-runner',
    name: 'Aero Runner V2',
    short: 'Aero Runner',
    cat: 'footwear',
    art: 'sneaker',
    model: 'sneaker',
    price: 8999,
    mrp: 12499,
    rating: 4.8,
    reviews: '2.1k',
    badge: 'BESTSELLER',
    tagline: 'Featherlight knit runner with NitroFoam sole.',
    desc: 'Engineered knit upper, a 38 mm NitroFoam midsole and a carbon-tuned plate. Built for 5 AM runs and 11 PM plans — and light enough to forget you are wearing it.',
    specs: ['212 g featherweight', '38 mm NitroFoam midsole', 'Recycled knit upper'],
    variantLabel: 'Colourway',
    variants: [
      { id: 'volt', name: 'Volt Lime', swatch: '#c8ff2e', hex: { upper: '#17181b', accent: '#c8ff2e', sole: '#f2efe7', toe: '#2b2d33' } },
      { id: 'cloud', name: 'Cloud White', swatch: '#efece4', hex: { upper: '#e9e5db', accent: '#ff6a3d', sole: '#f7f4ed', toe: '#f7f4ed' } },
      { id: 'midnight', name: 'Midnight', swatch: '#4f7dff', hex: { upper: '#1c2640', accent: '#6ea8ff', sole: '#15171c', toe: '#2a3654' } },
    ],
  },
  {
    id: 'pulse-pro',
    name: 'Pulse Pro Smartwatch',
    short: 'Pulse Pro',
    cat: 'wearables',
    art: 'watch',
    model: 'watch',
    price: 8449,
    mrp: 18499,
    rating: 4.9,
    reviews: '3.4k',
    badge: 'FLASH DEAL',
    tagline: 'AMOLED always-on display, 14-day battery, AI coach.',
    desc: 'A titanium-grade case, 1.9" AMOLED always-on display and a 14-day battery. Tracks 120+ workouts, SpO2, sleep and stress — with an AI coach that actually answers back.',
    specs: ['1.9" AMOLED · 2000 nits', '14-day battery · fast charge', '120+ sport modes · 5 ATM'],
    variantLabel: 'Finish',
    variants: [
      { id: 'volt', name: 'Volt Black', swatch: '#c8ff2e', hex: { case: '#25272c', bezel: '#131418', band: '#c8ff2e', screen: '#c8ff2e' } },
      { id: 'steel', name: 'Titanium Steel', swatch: '#c9ccd2', hex: { case: '#c7cad0', bezel: '#8d9199', band: '#e9e4d8', screen: '#7de3ff' } },
      { id: 'rose', name: 'Rose Gold', swatch: '#e0a18f', hex: { case: '#dba391', bezel: '#9d6a5c', band: '#2b2228', screen: '#ffb38a' } },
    ],
  },
  {
    id: 'sonic-anc',
    name: 'Sonic ANC Headphones',
    short: 'Sonic ANC',
    cat: 'audio',
    art: 'headphones',
    model: 'headphones',
    price: 6499,
    mrp: 9999,
    rating: 4.7,
    reviews: '1.8k',
    badge: 'HOT',
    tagline: '42 dB hybrid ANC, 60-hour playtime, spatial audio.',
    desc: 'Over-ear cushions that disappear on your head, 42 dB hybrid noise cancelling and 60 hours of playtime. Spatial audio wraps around you; dual-device pairing keeps phone and laptop connected.',
    specs: ['42 dB hybrid ANC', '60 h playtime · 10 min = 8 h', 'Spatial audio · BT 5.4'],
    variantLabel: 'Colour',
    variants: [
      { id: 'obsidian', name: 'Obsidian', swatch: '#1d1f24', hex: { shell: '#1d1f24', accent: '#c8ff2e', cushion: '#2a2c31', plate: '#26282d' } },
      { id: 'cloud', name: 'Cloud', swatch: '#ece7dc', hex: { shell: '#ece7dc', accent: '#ff6a3d', cushion: '#d8d1c2', plate: '#f6f2e9' } },
      { id: 'forest', name: 'Forest', swatch: '#2f5a4c', hex: { shell: '#24443a', accent: '#e9d6b8', cushion: '#1a332c', plate: '#2e5548' } },
    ],
  },
  {
    id: 'volt-buds',
    name: 'Volt Buds Pro',
    short: 'Volt Buds',
    cat: 'audio',
    art: 'buds',
    price: 2999,
    mrp: 4499,
    rating: 4.6,
    reviews: '5.2k',
    badge: 'DEAL',
    tagline: 'Tiny ANC earbuds with 48-hour case battery.',
    desc: 'Six mics, 36 dB active noise cancelling and a pocketable case that keeps going for 48 hours. Sweat-proof and instantly paired the moment you flip the lid.',
    specs: ['36 dB ANC · transparency', '48 h with case', 'IPX5 sweat-proof'],
    variants: [
      { id: 'lime', name: 'Volt Lime', swatch: '#c8ff2e' },
      { id: 'white', name: 'Cloud White', swatch: '#ece7dc' },
      { id: 'black', name: 'Jet Black', swatch: '#1d1f24' },
    ],
  },
  {
    id: 'flux-gan',
    name: 'Flux 65W GaN Charger',
    short: 'Flux 65W',
    cat: 'essentials',
    art: 'charger',
    price: 1799,
    mrp: 2499,
    rating: 4.8,
    reviews: '940',
    badge: '',
    tagline: 'Three ports. Laptop-fast. Half the size.',
    desc: 'GaN III internals shrink a 65 W laptop charger into a palm-sized brick with two USB-C ports and one USB-A. Foldable pins, smart power sharing, zero wall drama.',
    specs: ['65 W total · 2C + 1A', 'GaN III · foldable pins', 'Charges laptop + phone + buds'],
    variants: [
      { id: 'black', name: 'Jet Black', swatch: '#1d1f24' },
      { id: 'white', name: 'Cloud White', swatch: '#ece7dc' },
      { id: 'lime', name: 'Volt Lime', swatch: '#c8ff2e' },
    ],
  },
  {
    id: 'orbit-mini',
    name: 'Orbit Mini Speaker',
    short: 'Orbit Mini',
    cat: 'audio',
    art: 'speaker',
    price: 3499,
    mrp: 4999,
    rating: 4.7,
    reviews: '1.2k',
    badge: 'NEW',
    tagline: '360° sound you can clip to a backpack.',
    desc: 'A 360° driver with a passive sub-radiator, 16 hours of playtime and an IP67 shell that shrugs off rain, pool splashes and Indian summers. Pair two for true stereo.',
    specs: ['360° sound · 20 W', '16 h playtime · IP67', 'Stereo pairing · USB-C'],
    variants: [
      { id: 'lime', name: 'Volt Lime', swatch: '#c8ff2e' },
      { id: 'grey', name: 'Stone Grey', swatch: '#8a8d94' },
      { id: 'orange', name: 'Signal Orange', swatch: '#ff6a3d' },
    ],
  },
  {
    id: 'stride-shorts',
    name: 'Stride 2-in-1 Shorts',
    short: 'Stride Shorts',
    cat: 'essentials',
    art: 'shorts',
    price: 1499,
    mrp: 2299,
    rating: 4.6,
    reviews: '760',
    badge: '',
    tagline: 'Quick-dry training shorts with zip phone pocket.',
    desc: 'Four-way stretch shell, compression liner and a zip pocket that actually holds your phone while you sprint. Sweat-wicking, odour-resistant, built for Mumbai humidity.',
    specs: ['4-way stretch · quick-dry', 'Zip phone pocket', '7" inseam · S–XXL'],
    variants: [
      { id: 'black', name: 'Jet Black', swatch: '#1d1f24' },
      { id: 'olive', name: 'Olive', swatch: '#4b5a3c' },
      { id: 'lime', name: 'Volt Lime', swatch: '#c8ff2e' },
    ],
  },
  {
    id: 'pulse-strap',
    name: 'Pulse Woven Strap',
    short: 'Woven Strap',
    cat: 'wearables',
    art: 'strap',
    price: 999,
    mrp: 1499,
    rating: 4.5,
    reviews: '510',
    badge: '',
    tagline: 'Breathable nylon band for Pulse Pro — swap in seconds.',
    desc: 'Soft woven nylon with a magnetic titanium clasp. Swaps tool-free in seconds and comes in colours loud enough to match your playlist.',
    specs: ['Fits Pulse Pro 22 mm', 'Magnetic clasp', 'Sweat & water resistant'],
    variants: [
      { id: 'lime', name: 'Volt Lime', swatch: '#c8ff2e' },
      { id: 'black', name: 'Jet Black', swatch: '#1d1f24' },
      { id: 'orange', name: 'Signal Orange', swatch: '#ff6a3d' },
    ],
  },
];

export const productById = (id) => PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];

export const MODEL_TO_PRODUCT = { sneaker: 'aero-runner', watch: 'pulse-pro', headphones: 'sonic-anc' };

/* --------------------------------------------------------------------------
   Small inline icons
   -------------------------------------------------------------------------- */
export const ICONS = {
  star: '<svg viewBox="0 0 20 20" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M10 1.6l2.5 5.3 5.8.7-4.3 4 1.2 5.7L10 14.5l-5.2 2.8 1.2-5.7-4.3-4 5.8-.7z"/></svg>',
  cart: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h2.2l2.1 11.2a1.6 1.6 0 0 0 1.6 1.3h8.4a1.6 1.6 0 0 0 1.6-1.2L20.6 7H6.1"/><circle cx="9.5" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/></svg>',
  wa: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.98L2 22l5.16-1.5A9.9 9.9 0 1 0 12.04 2Zm0 1.8a8.1 8.1 0 0 1 6.7 12.66 8.1 8.1 0 0 1-10.9 1.6l-.36-.22-2.84.82.84-2.74-.24-.38A8.1 8.1 0 0 1 12.04 3.8Zm-3.3 4.1c-.2 0-.5.06-.72.36-.24.3-.9 1.02-.9 2.42 0 1.4 1.02 2.76 1.16 2.94.14.2 1.96 3.1 4.8 4.22 2.36.94 2.84.76 3.36.7.52-.04 1.66-.68 1.9-1.34.24-.66.24-1.22.16-1.34-.08-.12-.28-.2-.6-.34-.3-.16-1.66-.82-1.92-.92-.26-.1-.44-.14-.64.14-.18.28-.72.92-.88 1.1-.16.2-.32.2-.6.08-.3-.14-1.26-.48-2.4-1.48-.88-.8-1.48-1.78-1.66-2.08-.16-.28-.02-.44.12-.58.14-.14.3-.34.44-.52.14-.16.2-.28.3-.48.08-.18.04-.36-.02-.5-.08-.14-.64-1.54-.88-2.1-.22-.54-.46-.48-.64-.48h-.5Z"/></svg>',
  arrow: '<span aria-hidden="true">→</span>',
  close: '<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15"/></svg>',
  plus: '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M8 3v10M3 8h10"/></svg>',
  minus: '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 8h10"/></svg>',
  eye: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12Z"/><circle cx="12" cy="12" r="2.8"/></svg>',
  copy: '<svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="2.4"/><path d="M13 7V5.4A2.4 2.4 0 0 0 10.6 3H5.4A2.4 2.4 0 0 0 3 5.4v5.2A2.4 2.4 0 0 0 5.4 13H7"/></svg>',
  check: '<svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10.5l4 4 8-9"/></svg>',
  truck: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 6h12v10H2zM14 9h4.5l3.5 3.5V16h-8"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/></svg>',
  shield: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.5l8 3v6c0 5-3.4 8.6-8 10-4.6-1.4-8-5-8-10v-6z"/><path d="M8.5 12l2.4 2.4 4.6-5"/></svg>',
  refresh: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 0 0-14.5-4.5L4 8M4 4v4h4M4 13a8 8 0 0 0 14.5 4.5L20 16M20 20v-4h-4"/></svg>',
  cod: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="6" width="19" height="12" rx="2.5"/><circle cx="12" cy="12" r="2.6"/><path d="M6 9.5v5M18 9.5v5"/></svg>',
};
