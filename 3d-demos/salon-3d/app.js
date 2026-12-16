/* ==========================================================================
   Lumière Atelier — UI logic: services, lookbook, booking, nav, 3D boot
   ========================================================================== */
import {
  IST_PHONE, WA, MSG_IST, MSG_GENERAL, $, $$, reduceMotion, escapeHTML, toast,
  ICONS, CATEGORIES, LOOKS, TIME_SLOTS,
} from './data.js?v=quote2';
import { lookSVG } from './looks.js';
import { initSalonScene } from './scene.js';

document.documentElement.classList.add('js');

/* --------------------------------------------------------------------------
   WhatsApp links
   -------------------------------------------------------------------------- */
$$('[data-wa-ist]').forEach((a) => {
  a.href = WA(MSG_IST);
  a.target = '_blank';
  a.rel = 'noopener';
});
$$('[data-wa-general]').forEach((a) => {
  a.href = WA(MSG_GENERAL);
  a.target = '_blank';
  a.rel = 'noopener';
});

/* --------------------------------------------------------------------------
   Preloader
   -------------------------------------------------------------------------- */
function hidePreloader() {
  const bar = $('#plBar');
  if (bar) requestAnimationFrame(() => { bar.style.width = '100%'; });
  const p = $('#preloader');
  if (!p) return;
  setTimeout(() => {
    p.classList.add('is-done');
    document.body.classList.add('is-loaded');
  }, 480);
  setTimeout(() => { p.remove(); }, 1600);
}

/* --------------------------------------------------------------------------
   Reveal on scroll
   -------------------------------------------------------------------------- */
function initReveal() {
  const items = $$('.reveal');
  if (!('IntersectionObserver' in window) || reduceMotion()) {
    items.forEach((el) => el.classList.add('is-in'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add('is-in');
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
  items.forEach((el) => io.observe(el));
}

/* --------------------------------------------------------------------------
   Hero intro
   -------------------------------------------------------------------------- */
function initHeroIntro() {
  const els = $$('.hero-el');
  const show = () => els.forEach((el) => { el.style.opacity = '1'; el.style.transform = 'none'; });
  if (reduceMotion() || !window.gsap) { show(); return; }
  window.gsap.fromTo(els, { opacity: 0, y: 28 }, {
    opacity: 1, y: 0, duration: 1.05, stagger: 0.11, ease: 'power3.out', delay: 0.55, clearProps: 'transform',
  });
  /* Safety: if GSAP was blocked after load, never leave the hero invisible */
  window.addEventListener('load', () => {
    setTimeout(() => { if (getComputedStyle(els[0]).opacity === '0') show(); }, 1200);
  });
}

/* --------------------------------------------------------------------------
   Navigation
   -------------------------------------------------------------------------- */
function initNav() {
  const nav = $('#nav');
  const burger = $('#hamburger');
  const links = $('#navLinks');
  const setOpen = (open) => {
    links.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  };
  burger.addEventListener('click', () => setOpen(!links.classList.contains('is-open')));
  links.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
  document.addEventListener('click', (e) => {
    if (links.classList.contains('is-open') && !e.target.closest('#nav')) setOpen(false);
  });
  window.addEventListener('resize', () => { if (window.innerWidth > 1020) setOpen(false); }, { passive: true });

  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 24);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Active link scroll-spy */
  const navAnchors = $$('#navLinks a[href^="#"]:not(.btn)');
  const sections = navAnchors.map((a) => $(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        navAnchors.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === `#${en.target.id}`));
      });
    }, { rootMargin: '-42% 0px -52% 0px', threshold: 0 });
    sections.forEach((s) => spy.observe(s));
  }
}

/* --------------------------------------------------------------------------
   Services
   -------------------------------------------------------------------------- */
let activeCat = CATEGORIES[0].id;

function renderSvcTabs() {
  $('#svcTabs').innerHTML = CATEGORIES.map((c) => `
    <button class="svc-tab${c.id === activeCat ? ' is-active' : ''}" type="button" role="tab"
      id="svcTab-${c.id}" aria-selected="${c.id === activeCat}" aria-controls="svcList" data-cat="${c.id}">
      <span class="svc-tab-name">${c.name}</span>
      <span class="svc-tab-count">${c.items.length}</span>
    </button>`).join('');
}

function renderSvcCategory(id) {
  const cat = CATEGORIES.find((c) => c.id === id) || CATEGORIES[0];
  activeCat = cat.id;
  $$('.svc-tab').forEach((t) => {
    const on = t.dataset.cat === cat.id;
    t.classList.toggle('is-active', on);
    t.setAttribute('aria-selected', String(on));
  });
  const aside = $('#svcAside');
  aside.innerHTML = `
    <span class="aside-kicker">${cat.kicker}</span>
    <div class="aside-icon">${ICONS[cat.icon] || ICONS.scissors}</div>
    <h3>${cat.title}</h3>
    <p>${cat.blurb}</p>
    <div class="aside-foot"><span>from</span><strong>${cat.from}</strong></div>`;
  aside.setAttribute('aria-labelledby', `svcTab-${cat.id}`);

  const list = $('#svcList');
  list.innerHTML = cat.items.map((it, i) => `
    <div class="svc-row" style="animation-delay:${i * 55}ms">
      <div class="svc-main">
        <h4>${it.name}</h4>
        <p>${it.desc}</p>
      </div>
      <div class="svc-meta">
        <div class="svc-price"><strong>${it.price}</strong><small>${it.meta}</small></div>
        <button class="svc-book" type="button" data-book-service="${escapeHTML(it.name)}">Book <span aria-hidden="true">→</span></button>
      </div>
    </div>`).join('');
}

function initServices() {
  renderSvcTabs();
  renderSvcCategory(activeCat);
  $('#svcTabs').addEventListener('click', (e) => {
    const tab = e.target.closest('.svc-tab');
    if (!tab || tab.dataset.cat === activeCat) return;
    renderSvcCategory(tab.dataset.cat);
  });
  /* Arrow-key support on the tablist */
  $('#svcTabs').addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const tabs = CATEGORIES.map((c) => c.id);
    const idx = tabs.indexOf(activeCat);
    const next = tabs[(idx + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
    renderSvcCategory(next);
    $(`#svcTab-${next}`)?.focus();
  });
}

/* --------------------------------------------------------------------------
   Lookbook (before / after slider)
   -------------------------------------------------------------------------- */
const lookState = { active: LOOKS[0].id, pos: 52, busy: false, timer: 0 };

function renderLookTabs() {
  $('#lookTabs').innerHTML = LOOKS.map((l, i) => `
    <button class="look-tab${l.id === lookState.active ? ' is-active' : ''}" type="button" role="tab"
      aria-selected="${l.id === lookState.active}" data-look="${l.id}">
      <span class="lt-num">0${i + 1}</span>
      <span class="lt-name">${l.name}</span>
      <span class="lt-tag">${l.tag}</span>
    </button>`).join('');
}

function setPos(v, fromInput = false) {
  const pos = Math.max(0, Math.min(100, Number(v)));
  lookState.pos = pos;
  $('#baStage').style.setProperty('--pos', `${pos}%`);
  const range = $('#baRange');
  if (!fromInput) range.value = String(pos);
  range.setAttribute('aria-valuetext', `${Math.round(pos)}% after`);
}

function paintLook(look) {
  $('#baAfter').innerHTML = lookSVG(look.id, 'after');
  $('#baBefore').innerHTML = lookSVG(look.id, 'before');
  $('#lookMeta').innerHTML = `
    <h3>${look.title}</h3>
    <p>${look.desc}</p>
    <div class="look-tags">${look.tags.map((t) => `<span>${t}</span>`).join('')}</div>
    <div class="look-meta-actions">
      <div class="look-meta-price"><small>${look.total}</small>${look.price}</div>
      <button class="btn btn-rose btn-small" type="button" data-book-service="${escapeHTML(look.service)}">Book this look <span aria-hidden="true">→</span></button>
    </div>`;
  $('#lookCaption').innerHTML = `<em>${look.name}</em> — drag to reveal the after`;
}

function setLook(id, animate = true) {
  const look = LOOKS.find((l) => l.id === id) || LOOKS[0];
  if (look.id === lookState.active && animate) return;
  lookState.active = look.id;
  renderLookTabs();
  const stage = $('#baStage');
  const swap = () => {
    paintLook(look);
    setPos(52);
  };
  clearTimeout(lookState.timer);
  if (animate && !reduceMotion()) {
    stage.classList.add('is-switching');
    lookState.timer = setTimeout(() => {
      swap();
      stage.classList.remove('is-switching');
    }, 250);
  } else {
    swap();
  }
}

function initLookbook() {
  paintLook(LOOKS[0]);
  renderLookTabs();
  setPos(lookState.pos);

  $('#lookTabs').addEventListener('click', (e) => {
    const tab = e.target.closest('.look-tab');
    if (tab) setLook(tab.dataset.look);
  });

  const range = $('#baRange');
  range.addEventListener('input', () => setPos(range.value, true));

  /* Keyboard: left/right already move the range natively; add Shift for bigger steps */
  range.addEventListener('keydown', (e) => {
    if (e.key === 'PageUp') { e.preventDefault(); setPos(lookState.pos + 10); }
    if (e.key === 'PageDown') { e.preventDefault(); setPos(lookState.pos - 10); }
  });

  /* Clicking the stage jumps the handle and starts a drag via the native range */
  const stage = $('#baStage');
  stage.addEventListener('pointerdown', (e) => {
    if (e.target === range) return;
    const r = stage.getBoundingClientRect();
    setPos(((e.clientX - r.left) / r.width) * 100);
  });
}

/* --------------------------------------------------------------------------
   Booking form
   -------------------------------------------------------------------------- */
const SERVICE_CATEGORY = {};
CATEGORIES.forEach((c) => c.items.forEach((it) => { SERVICE_CATEGORY[it.name] = c.id; }));
const BRIDAL_SERVICES = new Set((CATEGORIES.find((c) => c.id === 'bridal') || { items: [] }).items.map((i) => i.name));

const istDateStr = (d = new Date()) =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);

function populateBookingFields() {
  const svc = $('#sbService');
  const placeholder = svc.querySelector('option')?.outerHTML || '<option value="Not sure yet — please advise">Not sure yet — please advise</option>';
  svc.innerHTML = placeholder + CATEGORIES.map((c) => `
    <optgroup label="${c.name}">
      ${c.items.map((it) => `<option value="${escapeHTML(it.name)}">${it.name} · ${it.price}</option>`).join('')}
    </optgroup>`).join('');

  const time = $('#sbTime');
  time.innerHTML = `<option value="">Select a time</option>` + TIME_SLOTS.map((t) => `<option value="${t}">${t}</option>`).join('');

  const date = $('#sbDate');
  date.min = istDateStr();
}

function setFieldError(id, msg) {
  const input = $(`#${id}`);
  const err = document.querySelector(`[data-err="${id}"]`);
  const field = input.closest('.field');
  field.classList.toggle('has-error', Boolean(msg));
  input.setAttribute('aria-invalid', msg ? 'true' : 'false');
  if (err) {
    err.textContent = msg || '';
    err.classList.toggle('is-shown', Boolean(msg));
  }
  return !msg;
}

function validateBooking(data) {
  const errors = {};
  if (!data.name || data.name.length < 2) errors.sbName = 'Please tell us your name (at least 2 characters).';

  const digits = data.phone.replace(/\D/g, '');
  let local = digits;
  if (local.length === 12 && local.startsWith('91')) local = local.slice(2);
  else if (local.length === 11 && local.startsWith('0')) local = local.slice(1);
  if (!/^[6-9]\d{9}$/.test(local)) errors.sbPhone = 'Enter a valid 10-digit Indian mobile number.';

  if (!data.service) errors.sbService = 'Please choose a service.';

  if (!data.date) {
    errors.sbDate = 'Pick a preferred date.';
  } else {
    const today = istDateStr();
    const d = new Date(`${data.date}T12:00:00`);
    if (Number.isNaN(d.getTime())) errors.sbDate = 'Pick a valid date.';
    else if (data.date < today) errors.sbDate = 'Please pick today or a future date.';
    else if (d.getDay() === 1) errors.sbDate = 'We’re closed on Mondays — please pick another day.';
  }

  if (!data.time) errors.sbTime = 'Choose a preferred time.';

  return { errors, localPhone: local };
}

function formatBookingDate(dateStr) {
  const d = new Date(`${dateStr}T12:00:00`);
  return d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
}

function initBooking() {
  populateBookingFields();
  const form = $('#bookingForm');
  const wrap = $('#bookingFormWrap');
  const success = $('#bookingSuccess');
  const summary = $('#bookingSummary');
  const waLink = $('#bookingWaLink');
  const card = form.closest('.booking-card');

  const clearErrors = () => ['sbName', 'sbPhone', 'sbService', 'sbDate', 'sbTime'].forEach((id) => setFieldError(id, ''));

  form.addEventListener('input', (e) => {
    const id = e.target.id;
    if (['sbName', 'sbPhone', 'sbService', 'sbDate', 'sbTime'].includes(id)) setFieldError(id, '');
  });
  form.addEventListener('change', (e) => {
    const id = e.target.id;
    if (['sbService', 'sbDate', 'sbTime'].includes(id)) setFieldError(id, '');
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const data = {
      name: String(fd.get('name') || '').trim(),
      phone: String(fd.get('phone') || '').trim(),
      service: String(fd.get('service') || ''),
      stylist: String(fd.get('stylist') || 'No preference'),
      date: String(fd.get('date') || ''),
      time: String(fd.get('time') || ''),
      type: String(fd.get('type') || fd.get('occasion') || 'First visit'),
      notes: String(fd.get('notes') || '').trim(),
    };

    const { errors, localPhone } = validateBooking(data);
    const ids = ['sbName', 'sbPhone', 'sbService', 'sbDate', 'sbTime'];
    ids.forEach((id) => setFieldError(id, errors[id] || ''));
    const firstBad = ids.find((id) => errors[id]);
    if (firstBad) {
      const el = $(`#${firstBad}`);
      el.focus({ preventScroll: true });
      el.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'center' });
      toast(errors[firstBad]);
      return;
    }

    const prettyDate = formatBookingDate(data.date);
    const msg = [
      'Hi Lumière Atelier! I’d like to book an appointment.',
      '',
      `• Name: ${data.name}`,
      `• WhatsApp: +91 ${localPhone}`,
      `• Service: ${data.service}`,
      `• Stylist: ${data.stylist}`,
      `• Preferred date: ${prettyDate}`,
      `• Preferred time: ${data.time}`,
      `• Occasion: ${data.type}`,
      data.notes ? `• Notes: ${data.notes}` : '',
      '',
      'Please confirm my slot. Thank you!',
    ].filter((l, i, arr) => l !== '' || (i > 0 && i < arr.length - 1)).join('\n');

    const url = WA(msg);
    waLink.href = url;

    const rows = [
      ['Name', data.name],
      ['Service', data.service],
      ['Stylist', data.stylist],
      ['Date', prettyDate],
      ['Time', data.time],
      ['Occasion', data.type],
    ];
    if (data.notes) rows.push(['Notes', data.notes]);
    summary.innerHTML = rows.map(([k, v]) => `<div class="sum-row"><dt>${k}</dt><dd>${escapeHTML(v)}</dd></div>`).join('');

    wrap.hidden = true;
    success.hidden = false;

    /* Open WhatsApp in a new tab; the success panel keeps a manual fallback link */
    try { window.open(url, '_blank', 'noopener'); } catch (_) { /* popup blocked — link below */ }
    toast('Opening WhatsApp with your booking summary…');
    success.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'center' });
  });

  $('#bookingAgain').addEventListener('click', () => {
    form.reset();
    clearErrors();
    success.hidden = true;
    wrap.hidden = false;
    $('#sbDate').min = istDateStr();
    $('#sbName').focus({ preventScroll: true });
    wrap.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'center' });
  });

  /* Prefill from service rows, lookbook buttons and stylist cards */
  document.addEventListener('click', (e) => {
    const bookSvc = e.target.closest('[data-book-service]');
    const bookSty = e.target.closest('[data-book-stylist]');
    if (!bookSvc && !bookSty) return;
    e.preventDefault();

    if (!success.hidden) {
      success.hidden = true;
      wrap.hidden = false;
    }
    clearErrors();

    if (bookSvc) {
      const name = bookSvc.dataset.bookService;
      const sel = $('#sbService');
      sel.value = name;
      if (sel.value !== name) {
        /* Fallback: match an option by its text */
        const opt = Array.from(sel.options).find((o) => o.value === name || o.textContent.startsWith(name));
        if (opt) sel.value = opt.value;
      }
      if (BRIDAL_SERVICES.has(name)) $('#sbType').value = 'Bridal / wedding function';
    }
    if (bookSty) {
      const name = bookSty.dataset.bookStylist;
      const sel = $('#sbStylist');
      if (Array.from(sel.options).some((o) => o.value === name)) sel.value = name;
    }

    const booking = $('#booking');
    booking.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' });
    card.classList.remove('booking-is-flash');
    void card.offsetWidth;
    card.classList.add('booking-is-flash');
    setTimeout(() => card.classList.remove('booking-is-flash'), 1600);
    setTimeout(() => {
      if (success.hidden) $('#sbName').focus({ preventScroll: true });
    }, reduceMotion() ? 0 : 480);
    toast(bookSvc ? `“${bookSvc.dataset.bookService}” selected — add your details to book.` : `${bookSty.dataset.bookStylist} selected — add your details to book.`, 3200);
  });
}

/* --------------------------------------------------------------------------
   Live open / closed status (IST)
   -------------------------------------------------------------------------- */
function initOpenStatus() {
  const pill = $('#openPill');
  const heroLabel = $('#heroOpenLabel');
  const fmt = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  });
  const update = () => {
    const parts = Object.fromEntries(fmt.formatToParts(new Date()).map((p) => [p.type, p.value]));
    const day = parts.weekday; // Mon, Tue…
    const mins = Number(parts.hour) * 60 + Number(parts.minute);
    const closedDay = day === 'Mon';
    const isOpen = !closedDay && mins >= 600 && mins < 1230;

    if (pill) {
      pill.textContent = isOpen ? 'Open now' : 'Closed now';
      pill.classList.toggle('is-open', isOpen);
      pill.classList.toggle('is-closed', !isOpen);
    }
    if (heroLabel) {
      if (isOpen) heroLabel.textContent = 'Open now';
      else if (closedDay) heroLabel.textContent = 'Closed · Mon';
      else if (mins < 600) heroLabel.textContent = 'Opens 10 AM';
      else heroLabel.textContent = day === 'Sun' ? 'Opens Tue 10 AM' : 'Opens 10 AM';
    }
  };
  update();
  setInterval(update, 60000);
}

/* --------------------------------------------------------------------------
   3D hero
   -------------------------------------------------------------------------- */
function initHero3D() {
  const host = $('#heroStage');
  const canvas = $('#salon3d');
  if (!host || !canvas) return;
  try {
    initSalonScene({ canvas, host, reduceMotion: reduceMotion() });
  } catch (err) {
    host.classList.add('no-3d');
    console.warn('[Lumière Atelier] 3D hero unavailable, showing static fallback.', err);
  }
}

/* --------------------------------------------------------------------------
   Boot
   -------------------------------------------------------------------------- */
try {
  initServices();
  initLookbook();
  initBooking();
  initNav();
  initOpenStatus();
  initReveal();
  initHeroIntro();
  initHero3D();
} catch (err) {
  console.error('[Lumière Atelier] init error', err);
  document.querySelectorAll('.hero-el').forEach((el) => { el.style.opacity = '1'; });
}

/* Hide preloader after first paint (or 4s at the latest) */
const bootHide = () => setTimeout(hidePreloader, 120);
if (document.readyState === 'complete') bootHide();
else window.addEventListener('load', bootHide);
setTimeout(() => { const p = $('#preloader'); if (p && !p.classList.contains('is-done')) hidePreloader(); }, 4000);

/* Keep IST_PHONE referenced for quick console checks */
window.__LUMIERE_WA = IST_PHONE;
