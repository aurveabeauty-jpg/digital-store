/* ==========================================================================
   KINETIQ — storefront logic
   Product grid, quick view, 3D stage wiring, bag drawer, promo, countdown.
   ========================================================================== */
import {
  WA, MSG_IST, MSG_GENERAL, $, $$, reduceMotion, escapeHTML, fmtINR, pctOff, toast,
  PROMO, FREE_SHIP_AT, SHIP_FEE, CATEGORIES, LIGHTS, FLASH, PRODUCTS, productById, MODEL_TO_PRODUCT, ICONS,
} from './data.js?v=quote2';

const reduced = reduceMotion();
const CAT_LABEL = { wearables: 'Wearables', audio: 'Audio', footwear: 'Footwear', essentials: 'Essentials' };
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (_) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {} },
};
const CART_KEY = 'kinetiq_bag_v1';
const PROMO_KEY = 'kinetiq_promo_v1';
let cart = store.get(CART_KEY, []);
if (!Array.isArray(cart)) cart = [];
cart = cart.filter((it) => it && PRODUCTS.some((p) => p.id === it.id) && Number(it.qty) > 0)
  .map((it) => ({ id: it.id, vid: String(it.vid || ''), qty: Math.min(9, Math.max(1, Math.round(Number(it.qty)) || 1)) }));
let promoOn = Boolean(store.get(PROMO_KEY, false));

/* --------------------------------------------------------------------------
   Inline product art (procedural SVG)
   -------------------------------------------------------------------------- */
function artSVG(type, accent = '#c8ff2e') {
  const A = accent;
  switch (type) {
    case 'sneaker':
      return `<svg viewBox="0 0 240 180" aria-hidden="true">
        <ellipse cx="122" cy="158" rx="92" ry="9" fill="rgba(0,0,0,.4)"/>
        <path d="M26 126c0-14 8-24 20-32l36-26c8-6 14-14 20-24 4-8 12-12 22-10l18 4c8 2 10 8 8 16l-6 16 48 22c14 6 22 16 22 28v12H26z" fill="#2b2e37"/>
        <path d="M40 106l42-30c7 11 18 17 32 17l-10 25z" fill="#3a3e49"/>
        <path d="M26 130h168v10c0 9-7 16-16 16H42c-9 0-16-7-16-16z" fill="#efece4"/>
        <path d="M26 142h168v4c0 6-5 10-11 10H37c-6 0-11-4-11-10z" fill="${A}"/>
        <path d="M118 72l64 30-9 18-64-30z" fill="${A}"/>
        <path d="M138 60l58 28-4 9-58-28z" fill="#ff6a3d"/>
        <path d="M82 72l18 16M95 63l18 16M108 54l18 16" stroke="#f2efe7" stroke-width="4.5" stroke-linecap="round" fill="none"/>
        <circle cx="196" cy="140" r="4" fill="#1b1d22"/>
      </svg>`;
    case 'watch':
      return `<svg viewBox="0 0 240 180" aria-hidden="true">
        <ellipse cx="120" cy="170" rx="56" ry="7" fill="rgba(0,0,0,.4)"/>
        <rect x="97" y="8" width="46" height="56" rx="12" fill="${A}"/>
        <rect x="97" y="116" width="46" height="58" rx="12" fill="${A}"/>
        <rect x="76" y="40" width="88" height="104" rx="26" fill="#2c2f37"/>
        <rect x="82" y="46" width="76" height="92" rx="21" fill="#0a0b0e"/>
        <rect x="82" y="46" width="76" height="92" rx="21" fill="${A}" opacity=".14"/>
        <text x="120" y="86" text-anchor="middle" font-family="'Space Grotesk',Arial,sans-serif" font-size="25" font-weight="700" fill="${A}">10:09</text>
        <text x="120" y="102" text-anchor="middle" font-family="'Space Grotesk',Arial,sans-serif" font-size="8" font-weight="600" letter-spacing="2.4" fill="#aab0bd">PULSE PRO</text>
        <rect x="97" y="112" width="46" height="5" rx="2.5" fill="#22252c"/>
        <rect x="97" y="112" width="30" height="5" rx="2.5" fill="${A}"/>
        <rect x="164" y="80" width="7" height="18" rx="3" fill="#3d414b"/>
      </svg>`;
    case 'headphones':
      return `<svg viewBox="0 0 240 180" aria-hidden="true">
        <ellipse cx="120" cy="170" rx="70" ry="7" fill="rgba(0,0,0,.4)"/>
        <path d="M60 116V94a60 60 0 0 1 120 0v22" fill="none" stroke="${A}" stroke-width="13" stroke-linecap="round"/>
        <path d="M76 98v18M164 98v18" stroke="#2c2f37" stroke-width="16" stroke-linecap="round"/>
        <rect x="42" y="94" width="44" height="72" rx="20" fill="#2c2f37"/>
        <rect x="154" y="94" width="44" height="72" rx="20" fill="#2c2f37"/>
        <rect x="52" y="104" width="24" height="52" rx="12" fill="#3b3f4a"/>
        <rect x="164" y="104" width="24" height="52" rx="12" fill="#3b3f4a"/>
        <circle cx="64" cy="130" r="6" fill="${A}"/>
        <circle cx="176" cy="130" r="6" fill="${A}"/>
      </svg>`;
    case 'buds':
      return `<svg viewBox="0 0 240 180" aria-hidden="true">
        <ellipse cx="120" cy="166" rx="78" ry="8" fill="rgba(0,0,0,.4)"/>
        <rect x="62" y="82" width="116" height="74" rx="34" fill="#2c2f37"/>
        <rect x="62" y="82" width="116" height="28" rx="14" fill="#3a3e49"/>
        <circle cx="120" cy="126" r="5" fill="${A}"/>
        <ellipse cx="96" cy="46" rx="16" ry="19" fill="#f0ede5"/>
        <rect x="92" y="60" width="9" height="30" rx="4.5" fill="#f0ede5"/>
        <circle cx="96" cy="46" r="6.5" fill="${A}"/>
        <ellipse cx="148" cy="46" rx="16" ry="19" fill="#f0ede5"/>
        <rect x="144" y="60" width="9" height="30" rx="4.5" fill="#f0ede5"/>
        <circle cx="148" cy="46" r="6.5" fill="#1d1f24"/>
      </svg>`;
    case 'charger':
      return `<svg viewBox="0 0 240 180" aria-hidden="true">
        <ellipse cx="120" cy="164" rx="62" ry="7" fill="rgba(0,0,0,.4)"/>
        <rect x="100" y="22" width="7" height="22" rx="2.5" fill="#9aa0ad"/>
        <rect x="133" y="22" width="7" height="22" rx="2.5" fill="#9aa0ad"/>
        <rect x="74" y="38" width="92" height="116" rx="24" fill="#2c2f37"/>
        <rect x="82" y="46" width="76" height="100" rx="18" fill="#3a3e49"/>
        <path d="M124 64l-18 28h13l-5 26 22-32h-13z" fill="${A}"/>
        <rect x="92" y="128" width="20" height="8" rx="4" fill="#12141a"/>
        <rect x="118" y="128" width="20" height="8" rx="4" fill="#12141a"/>
        <rect x="144" y="129" width="10" height="6" rx="3" fill="#12141a"/>
        <circle cx="100" cy="58" r="2.5" fill="${A}"/>
      </svg>`;
    case 'speaker':
      return `<svg viewBox="0 0 240 180" aria-hidden="true">
        <ellipse cx="120" cy="166" rx="52" ry="8" fill="rgba(0,0,0,.4)"/>
        <rect x="78" y="30" width="84" height="130" rx="36" fill="#2c2f37"/>
        <rect x="86" y="38" width="68" height="114" rx="30" fill="#1a1c22"/>
        <rect x="92" y="46" width="56" height="5" rx="2.5" fill="${A}"/>
        <circle cx="120" cy="98" r="27" fill="#23262d"/>
        <circle cx="120" cy="98" r="17" fill="none" stroke="${A}" stroke-width="4"/>
        <circle cx="120" cy="98" r="6" fill="#3d414b"/>
        <circle cx="104" cy="142" r="3" fill="${A}"/>
        <circle cx="120" cy="142" r="3" fill="#555b66"/>
        <circle cx="136" cy="142" r="3" fill="#555b66"/>
      </svg>`;
    case 'shorts':
      return `<svg viewBox="0 0 240 180" aria-hidden="true">
        <ellipse cx="120" cy="166" rx="68" ry="7" fill="rgba(0,0,0,.4)"/>
        <path d="M70 32h100l14 124h-52l-12-56-12 56H56z" fill="#2c2f37"/>
        <path d="M70 32h100l3 24H67z" fill="#3a3e49"/>
        <path d="M82 32h6l-16 124H56z" fill="${A}"/>
        <path d="M150 56v100" stroke="#454a56" stroke-width="3" stroke-dasharray="6 6"/>
        <path d="M70 32h100" stroke="${A}" stroke-width="5" stroke-linecap="round"/>
        <rect x="108" y="45" width="24" height="6" rx="3" fill="${A}"/>
      </svg>`;
    case 'strap':
    default:
      return `<svg viewBox="0 0 240 180" aria-hidden="true">
        <ellipse cx="120" cy="162" rx="76" ry="7" fill="rgba(0,0,0,.4)"/>
        <path d="M40 104c32-46 62 30 96-8s44 8 66-20" fill="none" stroke="${A}" stroke-width="30" stroke-linecap="round"/>
        <path d="M40 104c32-46 62 30 96-8s44 8 66-20" fill="none" stroke="#15171c" stroke-width="18" stroke-linecap="round" stroke-dasharray="11 9"/>
        <rect x="104" y="82" width="34" height="38" rx="10" fill="#2c2f37" transform="rotate(-14 121 101)"/>
        <rect x="112" y="90" width="18" height="22" rx="5" fill="none" stroke="${A}" stroke-width="3" transform="rotate(-14 121 101)"/>
      </svg>`;
  }
}

/* --------------------------------------------------------------------------
   Global WhatsApp + icon wiring
   -------------------------------------------------------------------------- */
function wireStatic() {
  $$('[data-wa-general]').forEach((a) => { a.href = WA(MSG_GENERAL); a.target = '_blank'; a.rel = 'noopener'; });
  $$('[data-wa-ist]').forEach((a) => { a.href = WA(MSG_IST); a.target = '_blank'; a.rel = 'noopener'; });
  $$('[data-icon]').forEach((el) => { el.innerHTML = ICONS[el.dataset.icon] || ''; });
}

/* --------------------------------------------------------------------------
   Product grid
   -------------------------------------------------------------------------- */
let activeCat = 'all';
let revealIO = null;
function observeReveals() {
  const els = $$('.reveal:not(.is-in)');
  if (reduced || !('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('is-in')); return; }
  if (!revealIO) {
    revealIO = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); revealIO.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
  }
  els.forEach((e) => revealIO.observe(e));
}

function renderFilters() {
  const counts = { all: PRODUCTS.length };
  PRODUCTS.forEach((p) => { counts[p.cat] = (counts[p.cat] || 0) + 1; });
  $('#filters').innerHTML = CATEGORIES.map((c) => {
    const on = c.id === activeCat;
    return `<button class="filter${on ? ' is-active' : ''}" type="button" role="tab" aria-selected="${on}" data-cat="${c.id}">${escapeHTML(c.label)}<span>${counts[c.id] || 0}</span></button>`;
  }).join('');
}

function cardHTML(p) {
  const off = pctOff(p.price, p.mrp);
  const isFlash = p.id === FLASH.productId;
  const art = artSVG(p.art, p.variants[0].swatch || '#c8ff2e');
  return `<article class="p-card reveal" data-id="${p.id}">
    <div class="p-tile">
      <span class="p-cat-tag">${CAT_LABEL[p.cat]}</span>
      ${p.badge ? `<span class="p-badge${isFlash ? ' is-flash' : ''}">${p.badge}</span>` : ''}
      <div class="p-art">${art}</div>
      <button class="p-quick" type="button" data-quick="${p.id}" aria-label="Quick view: ${escapeHTML(p.name)}">${ICONS.eye}<span>Quick view</span></button>
      ${p.model ? `<button class="p-3d" type="button" data-spin="${p.id}">Spin in 3D ${ICONS.arrow}</button>` : ''}
    </div>
    <div class="p-body">
      <div class="p-top">
        <span class="p-rating"><span class="stars" aria-hidden="true">★</span> ${p.rating} <i>(${p.reviews})</i></span>
        <span class="p-dot-row" aria-hidden="true">${p.variants.map((v) => `<i style="background:${v.swatch}"></i>`).join('')}</span>
      </div>
      <h3 class="p-name">${escapeHTML(p.name)}</h3>
      <p class="p-tag">${escapeHTML(p.tagline)}</p>
      <div class="p-foot">
        <p class="p-price"><strong>${fmtINR(p.price)}</strong><s>${fmtINR(p.mrp)}</s><em>${off}% off</em></p>
        <button class="p-add" type="button" data-add="${p.id}" aria-label="Add ${escapeHTML(p.name)} to bag">${ICONS.plus}<span>Add</span></button>
      </div>
    </div>
  </article>`;
}

function renderGrid() {
  const list = activeCat === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.cat === activeCat);
  $('#productGrid').innerHTML = list.map(cardHTML).join('');
  renderFilters();
  observeReveals();
}

function setCategory(cat) {
  activeCat = CATEGORIES.some((c) => c.id === cat) ? cat : 'all';
  renderGrid();
}

/* --------------------------------------------------------------------------
   3D stage
   -------------------------------------------------------------------------- */
let stage = null;
let stageReady = false;
let stageProduct = productById('aero-runner');
let stageVariant = 0;
let stageLight = 'studio';
let hintUsed = false;

function titleCase(s = '') { return s.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase()); }

function renderStageSwatches() {
  const p = stageProduct;
  $('#stageSwatches').innerHTML = p.variants.map((v, i) => {
    const on = i === stageVariant;
    const sw = v.hex ? (v.hex.accent || v.hex.screen || v.swatch) : v.swatch;
    return `<button class="swatch${on ? ' is-active' : ''}" type="button" data-si="${i}" aria-pressed="${on}" aria-label="${escapeHTML(v.name)}" title="${escapeHTML(v.name)}"><i style="background:${sw}"></i></button>`;
  }).join('');
}

function renderStageLights() {
  $('#stageLights').innerHTML = LIGHTS.map((l) => {
    const on = l.id === stageLight;
    return `<button class="pill${on ? ' is-active' : ''}" type="button" data-light="${l.id}" aria-pressed="${on}">${escapeHTML(l.label)}</button>`;
  }).join('');
}

function setStageProduct(id, { scroll = false } = {}) {
  const p = productById(id);
  if (!p.model) return;
  stageProduct = p;
  stageVariant = 0;
  $$('.stage-tab').forEach((t) => {
    const on = t.dataset.model === id;
    t.classList.toggle('is-active', on);
    t.setAttribute('aria-selected', String(on));
  });
  $('#spCat').textContent = `${CAT_LABEL[p.cat]} · ${titleCase(p.badge || 'New drop')}`;
  $('#spName').textContent = p.name;
  $('#spPrice').textContent = fmtINR(p.price);
  $('#spMrp').textContent = fmtINR(p.mrp);
  $('#spOff').textContent = `${pctOff(p.price, p.mrp)}% off`;
  $('#spVariantName').textContent = p.variants[stageVariant].name;
  renderStageSwatches();
  renderStageLights();
  $('#stageFallback').innerHTML = artSVG(p.art, p.variants[stageVariant].swatch);
  if (stageReady && stage) stage.setModel(p.model, p.variants[stageVariant].hex);
  if (scroll) $('#hero').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
}

function setStageVariant(i) {
  if (!stageProduct.variants[i]) return;
  stageVariant = i;
  const v = stageProduct.variants[i];
  $('#spVariantName').textContent = v.name;
  renderStageSwatches();
  $('#stageFallback').innerHTML = artSVG(stageProduct.art, v.hex ? (v.hex.accent || v.hex.screen || v.swatch) : v.swatch);
  if (stageReady && stage) stage.setVariant(v.hex);
}

function setStageLight(id) {
  if (!LIGHTS.some((l) => l.id === id)) return;
  stageLight = id;
  $('#spLightName').textContent = (LIGHTS.find((l) => l.id === id) || LIGHTS[0]).label;
  renderStageLights();
  if (stageReady && stage) stage.setLight(id);
}

async function initStage() {
  const stageEl = $('#stage3d');
  const host = $('#heroStage');
  const canvas = $('#shop3d');
  let ok = false;
  try {
    const mod = await import('./scene.js');
    stage = mod.initShopScene({
      canvas, host, reduceMotion: reduced,
      model: stageProduct.model, hex: stageProduct.variants[stageVariant].hex, light: stageLight,
    });
    ok = true;
  } catch (err) {
    console.warn('Kinetiq 3D stage unavailable — showing illustrated fallback.', err);
  }
  stageReady = ok;
  stageEl.classList.toggle('is-ready', ok);
  if (!ok) {
    stageEl.classList.add('no-3d');
    host.classList.add('no-3d');
    const autoBtn = $('#stageAuto');
    if (autoBtn) { autoBtn.disabled = true; autoBtn.setAttribute('aria-pressed', 'false'); }
    const hint = $('#stageHint');
    if (hint) hint.hidden = true;
  }
  $('#stageFallback').innerHTML = artSVG(stageProduct.art, stageProduct.variants[stageVariant].swatch);
}

function wireStage() {
  const stageEl = $('#stage3d');
  const tabs = $$('.stage-tab');
  tabs.forEach((t) => t.addEventListener('click', () => setStageProduct(t.dataset.model)));
  $('#stageSwatches').addEventListener('click', (e) => {
    const b = e.target.closest('[data-si]');
    if (b) setStageVariant(Number(b.dataset.si));
  });
  $('#stageLights').addEventListener('click', (e) => {
    const b = e.target.closest('[data-light]');
    if (b) setStageLight(b.dataset.light);
  });
  $('#stageAdd').addEventListener('click', () => addToCart(stageProduct.id, stageProduct.variants[stageVariant].id, 1));

  const autoBtn = $('#stageAuto');
  autoBtn.addEventListener('click', () => {
    if (!stageReady || !stage) return;
    const next = autoBtn.getAttribute('aria-pressed') !== 'true';
    autoBtn.setAttribute('aria-pressed', String(next));
    stage.setAutoRotate(next);
    toast(next ? 'Auto-spin on — drag anytime to take over.' : 'Auto-spin off — drag to rotate.');
  });
  $('#stageReset').addEventListener('click', () => {
    if (stageReady && stage) { stage.resetView(); toast('View reset.'); }
  });

  const markUsed = () => {
    if (hintUsed) return;
    hintUsed = true;
    $('#stageHint')?.classList.add('is-used');
  };
  stageEl.addEventListener('pointerdown', markUsed, { passive: true });
  stageEl.addEventListener('wheel', (e) => {
    // Let the page scroll normally over the canvas.
    if (e.ctrlKey) e.preventDefault();
  }, { passive: true });
}

/* Open studio / deal helpers */
function wireLaunchers() {
  $('#openStudio')?.addEventListener('click', () => {
    const hero = $('#heroStage');
    hero.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
    hero.classList.remove('is-pinged');
    void hero.offsetWidth;
    hero.classList.add('is-pinged');
  });
  $$('[data-spin]').forEach((b) => b.addEventListener('click', () => {
    setStageProduct(b.dataset.spin);
    if (b.closest('#quick') || b.id === 'deal3d' || b.id === 'quickSpin') closeQuick();
    $('#heroStage').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
  }));
  $('#deal3d')?.addEventListener('click', () => {
    setStageProduct(FLASH.productId);
    $('#heroStage').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
  });
  $('#dealGrab')?.addEventListener('click', () => addToCart(FLASH.productId, productById(FLASH.productId).variants[0].id, 1));
  $$('[data-nav-cat]').forEach((a) => a.addEventListener('click', () => {
    setCategory(a.dataset.navCat);
    if (activeCat === a.dataset.navCat) {
      $('#shop').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }
  }));
}

/* --------------------------------------------------------------------------
   Bag / cart
   -------------------------------------------------------------------------- */
function variantOf(p, vid) { return p.variants.find((v) => v.id === vid) || p.variants[0]; }
function lineKey(it) { return `${it.id}::${it.vid}`; }

function totals() {
  let subtotal = 0, count = 0;
  cart.forEach((it) => { const p = productById(it.id); subtotal += p.price * it.qty; count += it.qty; });
  const discount = promoOn ? Math.round((subtotal * PROMO.pct) / 100) : 0;
  const net = subtotal - discount;
  const shipping = subtotal === 0 ? 0 : net >= FREE_SHIP_AT ? 0 : SHIP_FEE;
  return { subtotal, discount, shipping, total: net + shipping, count, net };
}

function saveCart() { store.set(CART_KEY, cart); }

function cartItemHTML(it) {
  const p = productById(it.id);
  const v = variantOf(p, it.vid);
  const accent = v.hex ? (v.hex.accent || v.hex.screen || v.swatch) : v.swatch;
  return `<div class="ci" data-key="${lineKey(it)}">
    <div class="ci-art p-tile">${artSVG(p.art, accent)}</div>
    <div class="ci-info">
      <p class="ci-cat">${CAT_LABEL[p.cat]}</p>
      <h3>${escapeHTML(p.name)}</h3>
      <p class="ci-var"><i style="background:${v.swatch}"></i>${escapeHTML(v.name)}</p>
      <div class="ci-row">
        <div class="qty qty-sm" role="group" aria-label="Quantity for ${escapeHTML(p.name)}">
          <button type="button" data-dec aria-label="Decrease quantity"${it.qty <= 1 ? ' disabled' : ''}>${ICONS.minus}</button>
          <strong>${it.qty}</strong>
          <button type="button" data-inc aria-label="Increase quantity"${it.qty >= 9 ? ' disabled' : ''}>${ICONS.plus}</button>
        </div>
        <div class="ci-prices"><strong>${fmtINR(p.price * it.qty)}</strong><s>${fmtINR(p.mrp * it.qty)}</s></div>
      </div>
    </div>
    <button class="ci-remove" type="button" data-remove aria-label="Remove ${escapeHTML(p.name)} from bag">${ICONS.close}</button>
  </div>`;
}

function checkoutMessage(t) {
  const lines = cart.map((it, i) => {
    const p = productById(it.id);
    const v = variantOf(p, it.vid);
    return `${i + 1}. ${p.name} — ${v.name} × ${it.qty} — ${fmtINR(p.price * it.qty)}`;
  });
  const out = ['Hi Kinetiq! I want to place an order:', '', ...lines, '', `Subtotal: ${fmtINR(t.subtotal)}`];
  if (t.discount) out.push(`Promo ${PROMO.code} (−${PROMO.pct}%): −${fmtINR(t.discount)}`);
  out.push(`Shipping: ${t.shipping === 0 ? 'FREE' : fmtINR(t.shipping)}`);
  out.push(`Total: ${fmtINR(t.total)}`);
  out.push('', 'Name:', 'Address:', 'Pincode:', 'Payment: COD / UPI');
  return out.join('\n');
}

function renderCart() {
  const t = totals();
  const badge = $('#cartCount');
  if (badge) { badge.textContent = String(t.count); badge.classList.toggle('is-zero', t.count === 0); }
  const titleCount = $('#cartTitleCount');
  if (titleCount) titleCount.textContent = `(${t.count})`;

  const itemsEl = $('#cartItems');
  const empty = t.count === 0;
  itemsEl.innerHTML = cart.map(cartItemHTML).join('');
  itemsEl.hidden = empty;
  $('#cartEmpty').hidden = !empty;
  $('#cartFoot').hidden = empty;

  // Free-shipping meter
  const shipEl = $('#cartShip');
  if (empty) {
    shipEl.hidden = true;
    shipEl.innerHTML = '';
  } else {
    shipEl.hidden = false;
    const remaining = Math.max(0, FREE_SHIP_AT - t.net);
    const pct = Math.min(100, Math.round((t.net / FREE_SHIP_AT) * 100));
    shipEl.innerHTML = remaining > 0
      ? `<p>Add <b>${fmtINR(remaining)}</b> more for free shipping</p><div class="cd-ship-bar"><span style="width:${pct}%"></span></div>`
      : `<p class="is-ok">${ICONS.check} You've unlocked <b>free shipping</b></p><div class="cd-ship-bar"><span style="width:100%"></span></div>`;
  }

  // Totals
  $('#tSubtotal').textContent = fmtINR(t.subtotal);
  $('#tDiscountRow').hidden = !t.discount;
  $('#tDiscountLabel').textContent = `${PROMO.code} · ${PROMO.pct}% off`;
  $('#tDiscount').textContent = `−${fmtINR(t.discount)}`;
  $('#tShipping').textContent = empty ? '—' : t.shipping === 0 ? 'FREE' : fmtINR(t.shipping);
  $('#tShipping').classList.toggle('is-free', !empty && t.shipping === 0);
  $('#tTotal').textContent = fmtINR(t.total);

  // Checkout button
  const btn = $('#checkoutBtn');
  if (empty) {
    btn.classList.add('is-disabled');
    btn.setAttribute('aria-disabled', 'true');
    btn.removeAttribute('href');
    btn.removeAttribute('target');
  } else {
    btn.classList.remove('is-disabled');
    btn.removeAttribute('aria-disabled');
    btn.href = WA(checkoutMessage(t));
    btn.target = '_blank';
    btn.rel = 'noopener';
    $('#checkoutLabel').textContent = `Checkout on WhatsApp · ${fmtINR(t.total)}`;
  }
  if (!empty) $('#checkoutLabel').textContent = `Checkout on WhatsApp · ${fmtINR(t.total)}`;

  // Keep the applied-promo notice (with its Remove button) in sync after reloads
  const pm = $('#promoMsg');
  if (pm) {
    if (promoOn && !pm.classList.contains('is-ok')) {
      pm.className = 'cd-promo-msg is-ok';
      pm.innerHTML = `${ICONS.check} <b>${PROMO.code}</b> applied — ${PROMO.label}. <button type="button" class="promo-remove" data-promo-remove>Remove</button>`;
    } else if (!promoOn && pm.classList.contains('is-ok')) {
      pm.className = 'cd-promo-msg';
      pm.innerHTML = '';
    }
  }
}

let cartReturnFocus = null;
function lockScroll(on) {
  document.documentElement.classList.toggle('is-locked', on);
}
function openCart() {
  if ($('#quick').classList.contains('is-open')) closeQuick(true);
  cartReturnFocus = document.activeElement;
  $('#cartDrawer').classList.add('is-open');
  $('#cartDrawer').setAttribute('aria-hidden', 'false');
  $('#overlay').classList.add('is-open');
  lockScroll(true);
  setTimeout(() => $('#cartClose')?.focus({ preventScroll: true }), 60);
}
function closeCart(silent = false) {
  if (!$('#cartDrawer').classList.contains('is-open')) return;
  $('#cartDrawer').classList.remove('is-open');
  $('#cartDrawer').setAttribute('aria-hidden', 'true');
  $('#overlay').classList.remove('is-open');
  if (!$('#quick').classList.contains('is-open')) lockScroll(false);
  if (!silent && cartReturnFocus && cartReturnFocus.focus) cartReturnFocus.focus({ preventScroll: true });
}

function bumpCart() {
  const b = $('#cartBtn');
  if (!b) return;
  b.classList.remove('is-bump');
  void b.offsetWidth;
  b.classList.add('is-bump');
}

function addToCart(id, vid, qty = 1, { open = true, quiet = false } = {}) {
  const p = productById(id);
  let v = p.variants.find((x) => x.id === vid) || p.variants[0];
  const q = Math.min(9, Math.max(1, Math.round(Number(qty) || 1)));
  const found = cart.find((it) => it.id === id && it.vid === v.id);
  if (found) found.qty = Math.min(9, found.qty + q);
  else cart.push({ id, vid: v.id, qty: q });
  saveCart();
  renderCart();
  bumpCart();
  if (!quiet) toast(`${p.short} · ${v.name} added to bag`);
  if (open) openCart();
}

function changeQty(key, delta) {
  const it = cart.find((x) => lineKey(x) === key);
  if (!it) return;
  it.qty = Math.min(9, Math.max(1, it.qty + delta));
  saveCart();
  renderCart();
}

function removeLine(key) {
  const it = cart.find((x) => lineKey(x) === key);
  if (!it) return;
  const p = productById(it.id);
  cart = cart.filter((x) => lineKey(x) !== key);
  saveCart();
  renderCart();
  toast(`${p.short} removed from bag`);
}

function setPromoMsg(kind, html) {
  const el = $('#promoMsg');
  if (!el) return;
  el.className = `cd-promo-msg${kind ? ' is-' + kind : ''}`;
  el.innerHTML = html;
}

function applyPromo() {
  const input = $('#promoInput');
  const raw = (input.value || '').trim().toUpperCase();
  if (!raw) { setPromoMsg('err', 'Enter a promo code first.'); input.focus(); return; }
  if (raw === PROMO.code) {
    if (promoOn) {
      promoOn = false;
      store.set(PROMO_KEY, false);
      renderCart();
      setPromoMsg('', 'Promo removed.');
    } else {
      promoOn = true;
      store.set(PROMO_KEY, true);
      input.value = '';
      renderCart();
      setPromoMsg('ok', `${ICONS.check} <b>${PROMO.code}</b> applied — ${PROMO.label}. <button type="button" class="promo-remove" data-promo-remove>Remove</button>`);
      toast(`${PROMO.code} applied — ${PROMO.label}!`);
    }
  } else {
    setPromoMsg('err', `“${escapeHTML(raw)}” isn’t a valid code. Try ${PROMO.code}.`);
  }
}

function wireCart() {
  $('#cartBtn').addEventListener('click', openCart);
  $('#cartClose').addEventListener('click', () => closeCart());
  $('#overlay').addEventListener('click', () => closeCart());
  $('#cartItems').addEventListener('click', (e) => {
    const row = e.target.closest('.ci');
    if (!row) return;
    const key = row.dataset.key;
    if (e.target.closest('[data-inc]')) changeQty(key, 1);
    else if (e.target.closest('[data-dec]')) changeQty(key, -1);
    else if (e.target.closest('[data-remove]')) removeLine(key);
  });
  $('#cartEmptyShop').addEventListener('click', () => {
    closeCart(true);
    setCategory('all');
    $('#shop').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  });
  $('#promoApply').addEventListener('click', applyPromo);
  $('#promoInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); applyPromo(); } });
  $('#promoMsg').addEventListener('click', (e) => {
    if (e.target.closest('[data-promo-remove]')) {
      promoOn = false;
      store.set(PROMO_KEY, false);
      renderCart();
      setPromoMsg('', 'Promo removed.');
    }
  });
  $('#checkoutBtn').addEventListener('click', (e) => {
    if (totals().count === 0) { e.preventDefault(); toast('Your bag is empty — add something first.'); }
  });
}

/* --------------------------------------------------------------------------
   Quick view
   -------------------------------------------------------------------------- */
let qProduct = null;
let qVariant = 0;
let qQty = 1;
let quickReturnFocus = null;

function quickAccent() {
  if (!qProduct) return '#c8ff2e';
  const v = qProduct.variants[qVariant];
  return v.hex ? (v.hex.accent || v.hex.screen || v.swatch) : v.swatch;
}

function renderQuickSwatches() {
  if (!qProduct) return;
  $('#qSwatches').innerHTML = qProduct.variants.map((v, i) => {
    const on = i === qVariant;
    return `<button class="swatch${on ? ' is-active' : ''}" type="button" data-qi="${i}" aria-pressed="${on}" aria-label="${escapeHTML(v.name)}" title="${escapeHTML(v.name)}"><i style="background:${v.swatch}"></i></button>`;
  }).join('');
}

function renderQuickArt() {
  if (!qProduct) return;
  $('#qArt').innerHTML = artSVG(qProduct.art, quickAccent());
  const v = qProduct.variants[qVariant];
  $('#qVariantName').textContent = v.name;
  $('#qWa').dataset.msg = `Hi Kinetiq! I'm interested in the ${qProduct.name} (${v.name}) at ${fmtINR(qProduct.price)}. Is it in stock?`;
}

function openQuick(id) {
  const p = productById(id);
  qProduct = p;
  qVariant = 0;
  qQty = 1;
  quickReturnFocus = document.activeElement;
  const tile = $('#qTile');
  tile.className = `quick-tile q-art-${p.art}`;
  tile.dataset.spin = p.model || '';
  const badge = $('#qBadge');
  if (p.badge) { badge.hidden = false; badge.textContent = p.badge; badge.classList.toggle('is-flash', p.id === FLASH.productId); }
  else { badge.hidden = true; badge.textContent = ''; }
  $('#qCat').textContent = `${CAT_LABEL[p.cat]} · ${p.model ? 'Live in 3D studio' : 'Kinetiq lab'}`;
  $('#qName').textContent = p.name;
  $('#qTag').textContent = p.tagline;
  $('#qRating').textContent = `${p.rating} · ${p.reviews} reviews`;
  $('#qPrice').textContent = fmtINR(p.price);
  $('#qMrp').textContent = fmtINR(p.mrp);
  $('#qOff').textContent = `${pctOff(p.price, p.mrp)}% off`;
  $('#qDesc').textContent = p.desc;
  $('#qVariantLabel').textContent = p.variantLabel || 'Colourway';
  $('#qSpecs').innerHTML = p.specs.map((s) => `<li>${ICONS.check}<span>${escapeHTML(s)}</span></li>`).join('');
  $('#qQty').textContent = '1';
  const spinBtn = $('#quickSpin');
  if (spinBtn) {
    spinBtn.hidden = !p.model;
    spinBtn.dataset.spin = p.id;
  }
  const hint = $('#qHint');
  if (hint) hint.textContent = p.model ? 'Psst — tap this tile to spin the real 3D version ↑' : 'Colourway preview — pick your finish below.';
  renderQuickSwatches();
  renderQuickArt();
  $('#quick').classList.add('is-open');
  $('#quick').setAttribute('aria-hidden', 'false');
  lockScroll(true);
  setTimeout(() => $('#quickClose')?.focus({ preventScroll: true }), 60);
}

function closeQuick(silent = false) {
  if (!$('#quick').classList.contains('is-open')) return;
  $('#quick').classList.remove('is-open');
  $('#quick').setAttribute('aria-hidden', 'true');
  if (!$('#cartDrawer').classList.contains('is-open')) lockScroll(false);
  if (!silent && quickReturnFocus && quickReturnFocus.focus) quickReturnFocus.focus({ preventScroll: true });
}

function wireQuick() {
  $('#quickClose').addEventListener('click', () => closeQuick());
  $$('[data-quick-close]').forEach((el) => el.addEventListener('click', () => closeQuick()));
  $('#qSwatches').addEventListener('click', (e) => {
    const b = e.target.closest('[data-qi]');
    if (!b) return;
    qVariant = Number(b.dataset.qi);
    renderQuickSwatches();
    renderQuickArt();
  });
  $('#qDec').addEventListener('click', () => { qQty = Math.max(1, qQty - 1); $('#qQty').textContent = String(qQty); });
  $('#qInc').addEventListener('click', () => { qQty = Math.min(9, qQty + 1); $('#qQty').textContent = String(qQty); });
  $('#qAdd').addEventListener('click', () => {
    if (!qProduct) return;
    const id = qProduct.id, vid = qProduct.variants[qVariant].id, qty = qQty;
    closeQuick(true);
    addToCart(id, vid, qty, { open: true });
  });
  $('#qWa').addEventListener('click', () => {
    const msg = $('#qWa').dataset.msg || MSG_GENERAL;
    window.open(WA(msg), '_blank', 'noopener');
  });
  $('#quickSpin')?.addEventListener('click', () => {
    if (!qProduct || !qProduct.model) return;
    const id = qProduct.id;
    closeQuick(true);
    setStageProduct(id);
    $('#heroStage').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
  });
}

/* --------------------------------------------------------------------------
   Countdown + flash deal
   -------------------------------------------------------------------------- */
const pad2 = (n) => String(n).padStart(2, '0');
function tickCountdown() {
  const now = new Date();
  const end = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0);
  let diff = Math.max(0, Math.floor((end - now) / 1000));
  const h = Math.floor(diff / 3600); diff -= h * 3600;
  const m = Math.floor(diff / 60); const s = diff - m * 60;
  const H = $('#cdH'), M = $('#cdM'), S = $('#cdS');
  if (H) H.textContent = pad2(h);
  if (M) M.textContent = pad2(m);
  if (S) S.textContent = pad2(s);
}

function initDeal() {
  tickCountdown();
  setInterval(tickCountdown, 1000);
  const pct = Math.round((FLASH.claimed / FLASH.total) * 100);
  const bar = $('#claimedBar');
  const claimedEl = $('#claimedCount');
  const pctEl = $('#claimedPct');
  const dealArt = $('#dealArt');
  if (dealArt) dealArt.innerHTML = artSVG('watch', '#c8ff2e');
  if (claimedEl) claimedEl.textContent = String(FLASH.claimed);
  if (pctEl) pctEl.textContent = `${pct}% gone`;
  if (bar) {
    bar.style.width = '0%';
    if (reduced) bar.style.width = `${pct}%`;
    else setTimeout(() => { bar.style.width = `${pct}%`; }, 350);
  }
}

/* --------------------------------------------------------------------------
   Header, navigation, keyboard
   -------------------------------------------------------------------------- */
function wireNav() {
  const nav = $('#nav');
  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 24);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const burger = $('#hamburger');
  const links = $('#navLinks');
  const setOpen = (open) => {
    links.classList.toggle('is-open', open);
    burger.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  };
  burger.addEventListener('click', () => setOpen(!links.classList.contains('is-open')));
  links.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if ($('#quick').classList.contains('is-open')) closeQuick();
      else if ($('#cartDrawer').classList.contains('is-open')) closeCart();
      else if (links.classList.contains('is-open')) { setOpen(false); burger.focus(); }
    }
  });

  // Grid event delegation
  $('#productGrid').addEventListener('click', (e) => {
    const quick = e.target.closest('[data-quick]');
    if (quick) { openQuick(quick.dataset.quick); return; }
    const add = e.target.closest('[data-add]');
    if (add) { addToCart(add.dataset.add, null, 1); return; }
    const spin = e.target.closest('[data-spin]');
    if (spin) {
      setStageProduct(spin.dataset.spin);
      $('#heroStage').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
    }
  });
  $('#filters').addEventListener('click', (e) => {
    const b = e.target.closest('[data-cat]');
    if (b) setCategory(b.dataset.cat);
  });
}

/* --------------------------------------------------------------------------
   GSAP garnish (optional; page works without it)
   -------------------------------------------------------------------------- */
function gsapGarnish() {
  if (reduced || !window.gsap) return;
  const g = window.gsap;
  if (window.ScrollTrigger) g.registerPlugin(window.ScrollTrigger);
  // Slow floating orbs in the hero background
  g.to('.orb-1', { y: 46, x: -24, duration: 7, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  g.to('.orb-2', { y: -38, x: 20, duration: 9, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  if (window.ScrollTrigger) {
    g.to('.hero-outline', {
      xPercent: -7, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.6 },
    });
    g.to('.deal-art', {
      yPercent: -10, ease: 'none',
      scrollTrigger: { trigger: '.deal-card', start: 'top bottom', end: 'bottom top', scrub: 0.8 },
    });
    g.to('.hero-bg .orb-1', {
      yPercent: 24, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.8 },
    });
    window.addEventListener('load', () => window.ScrollTrigger.refresh());
  }
}

/* --------------------------------------------------------------------------
   Boot
   -------------------------------------------------------------------------- */
function init() {
  wireStatic();
  renderGrid();
  wireNav();
  wireStage();
  wireLaunchers();
  wireCart();
  wireQuick();
  initDeal();
  setStageProduct('aero-runner');
  renderCart();
  observeReveals();
  initStage();
  const onLoad = () => gsapGarnish();
  if (document.readyState === 'complete') onLoad();
  else window.addEventListener('load', onLoad);
}

init();
