/* ==========================================================================
   Lumière Atelier — shared config, helpers & content data
   ========================================================================== */

/* Replace the placeholder with the salon's WhatsApp number.
   Format: country code + number, digits only (no +, spaces or dashes). */
export const IST_PHONE = '919876543210'; // TODO: replace with real WhatsApp number
export const WA = (text) => `mailto:hello@indiastoretech.com?subject=${encodeURIComponent('3D Demo Website')}&body=${encodeURIComponent(text)}`;
export const MSG_IST = 'Hi IndiaStoreTech, I want a website like Lumière Atelier';
export const MSG_GENERAL = "Hi Lumière Atelier! I'd like to know more about your services and book an appointment.";

export const $ = (sel, ctx = document) => ctx.querySelector(sel);
export const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
export const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const escapeHTML = (str) => String(str).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

let toastTimer = 0;
export function toast(msg, ms = 2800) {
  const el = $('#toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('is-shown');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('is-shown'), ms);
}

/* --------------------------------------------------------------------------
   ICONS
   -------------------------------------------------------------------------- */
const svgOpen = '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
export const ICONS = {
  scissors: `${svgOpen}<circle cx="17" cy="47" r="7"/><circle cx="47" cy="47" r="7"/><path d="M22 42 47 11M42 42 17 11"/><path d="M32 30v7" opacity=".5"/></svg>`,
  ring: `${svgOpen}<circle cx="32" cy="39" r="14"/><path d="m32 25-7-9h14Z"/><path d="M25 16h14" opacity=".5"/><path d="m32 14 3-6-3-4-3 4Z"/></svg>`,
  leaf: `${svgOpen}<path d="M32 56c0-20 6-34 22-42-2 22-10 34-22 42Z"/><path d="M32 56c-2-14-8-24-18-30 2 16 8 26 18 30Z" opacity=".7"/><path d="M32 56V34" opacity=".5"/></svg>`,
};

/* --------------------------------------------------------------------------
   SERVICES
   -------------------------------------------------------------------------- */
export const CATEGORIES = [
  {
    id: 'hair',
    name: 'Hair Styling',
    kicker: 'Cut · Colour · Care',
    title: 'Hair,<br>composed.',
    blurb: 'Precision cuts, hand-painted colour and glass-like gloss — each finished to grow out gracefully, never against your texture.',
    from: '₹1,800',
    icon: 'scissors',
    items: [
      { name: 'Signature Cut & Finish', desc: 'Consultation, precision cut, ritual wash and a mirror-shine blow-dry.', price: '₹1,800', meta: '60 min' },
      { name: 'Balayage / Ombré', desc: 'Hand-painted, sun-kissed dimension with a custom-toned gloss.', price: '₹6,500', meta: '150 min' },
      { name: 'Lumière Glass-Hair Ritual', desc: 'Bond-repair mask, watery gloss and cool-toned shine finish.', price: '₹4,200', meta: '75 min' },
      { name: 'Keratin Smoothing', desc: 'Formaldehyde-free frizz control that keeps body and movement.', price: '₹5,500', meta: '120 min' },
    ],
  },
  {
    id: 'bridal',
    name: 'Bridal Makeup',
    kicker: 'HD · Airbrush · Draping',
    title: 'Bridal,<br>undone.',
    blurb: 'Skin-first bases that photograph beautifully and still look like you at 2 a.m. Trials, draping and family glam handled with calm precision.',
    from: '₹6,000',
    icon: 'ring',
    items: [
      { name: 'Airbrush Bridal Glam', desc: 'Luminous airbrush base, soft-glam eyes, lashes and full draping for the wedding day.', price: '₹24,000', meta: '180 min' },
      { name: 'HD Bridal Makeup', desc: 'Long-wear HD base with a tailored eye look and hairstyling for the pheras.', price: '₹18,000', meta: '150 min' },
      { name: 'Engagement / Reception Look', desc: 'A refined second-look glam with hairstyling and saree or lehenga draping.', price: '₹9,500', meta: '90 min' },
      { name: 'Bridal Trial Session', desc: 'Two looks, products mapped and a photo test in studio light. Adjusted against your final booking.', price: '₹6,000', meta: '90 min' },
    ],
  },
  {
    id: 'skin',
    name: 'Skin & Spa',
    kicker: 'Glow · Calm · Reset',
    title: 'Skin,<br>luminous.',
    blurb: 'Results-led facials and slow, restorative rituals built around your skin barrier — never a one-size-fits-all menu.',
    from: '₹2,200',
    icon: 'leaf',
    items: [
      { name: 'Lumière HydraGlow Facial', desc: 'Triple cleanse, gentle exfoliation, hydro-infusion and a cooling sculpt massage.', price: '₹3,400', meta: '75 min' },
      { name: 'Vitamin C Brightening Peel', desc: 'A low-pH brightening peel to even tone and soften marks, layered with barrier care.', price: '₹2,800', meta: '45 min' },
      { name: 'Gua Sha Lymphatic Sculpt', desc: 'De-puffing facial massage with rose-quartz tools for jawline and cheekbone definition.', price: '₹2,200', meta: '60 min' },
      { name: 'Signature Skin Ritual', desc: 'Our most complete reset — facial, peel layer, under-eye and scalp massage.', price: '₹4,800', meta: '90 min' },
    ],
  },
];

/* --------------------------------------------------------------------------
   LOOKBOOK
   -------------------------------------------------------------------------- */
export const LOOKS = [
  {
    id: 'bridal',
    name: 'Bridal Luminance',
    tag: 'The Bride',
    service: 'Airbrush Bridal Glam',
    price: '₹24,000',
    title: 'The luminous bride',
    desc: 'Skin-first airbrush base, rose-gold lid, feather lashes and a soft blowout pinned under a hand-embroidered veil. Made for flash photography and for the people sitting across the mandap.',
    tags: ['HD airbrush base', 'Soft-glam eyes', 'Veil setting'],
    total: '180 min ritual',
    caption: 'Bridal Luminance — drag to reveal the after',
  },
  {
    id: 'balayage',
    name: 'Caramel Balayage',
    tag: 'Colour Edit',
    service: 'Balayage / Ombré',
    price: '₹6,500',
    title: 'Sunlit, hand-painted dimension',
    desc: 'Free-hand painted caramel ribbons through the mid-lengths and ends, glossed to a warm mirror finish. Lived-in, low-maintenance roots and a fringe that frames the cheekbones.',
    tags: ['Hand-painted balayage', 'Custom gloss', 'Face-framing layers'],
    total: '150 min ritual',
    caption: 'Caramel Balayage — drag to reveal the after',
  },
  {
    id: 'glass',
    name: 'Glass-Hair Mirror Shine',
    tag: 'Hair Ritual',
    service: 'Lumière Glass-Hair Ritual',
    price: '₹4,200',
    title: 'Liquid-glass shine, sharpened',
    desc: 'A blunt collarbone bob cut with a razor-clean line, bond-repair mask and cool-toned gloss. Needle-straight, weightless and reflective from every angle in the room.',
    tags: ['Blunt precision bob', 'Bond repair', 'Mirror gloss'],
    total: '75 min ritual',
    caption: 'Glass-Hair Mirror Shine — drag to reveal the after',
  },
];

/* --------------------------------------------------------------------------
   BOOKING SLOTS
   -------------------------------------------------------------------------- */
export const TIME_SLOTS = (() => {
  const out = [];
  for (let m = 10 * 60; m <= 19 * 60; m += 30) {
    const h24 = Math.floor(m / 60);
    const mm = String(m % 60).padStart(2, '0');
    const h12 = ((h24 + 11) % 12) + 1;
    out.push(`${h12}:${mm} ${h24 >= 12 ? 'PM' : 'AM'}`);
  }
  return out;
})();
