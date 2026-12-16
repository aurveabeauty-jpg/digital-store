/* =========================================================================
   Brew & Bloom — 3D Café Demo
   Three.js hero + GSAP ScrollTrigger menu + WhatsApp order tray + booking
   ========================================================================= */
import * as THREE from 'three';

document.documentElement.classList.add('js');

/* -------------------------------------------------------------------------
   CONFIG — TODO: replace with real WhatsApp numbers (digits only, with country code)
   ------------------------------------------------------------------------- */
const IST_PHONE = '919876543210'; // TODO: IndiaStoreTech's real WhatsApp number
const WA_CAFE = IST_PHONE;        // TODO: the café's WhatsApp number for orders & bookings
const IST_MSG = "Hi IndiaStoreTech! I saw the Brew & Bloom café 3D demo and I'd like a 3D website like this for my business.";
const STORAGE_KEY = 'brewbloom_tray_v1';
const HOURS = { open: 8, close: 23 }; // 8:00 AM – 11:00 PM

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const formatINR = (n) => '₹' + Number(n).toLocaleString('en-IN');
const waLink = (phone, text) => `mailto:hello@indiastoretech.com?subject=${encodeURIComponent('3D Demo Website')}&body=${encodeURIComponent(text)}`;

/* =========================================================================
   MENU DATA
   ========================================================================= */
const ART = {
  mug: `<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M28 50h52v20a26 26 0 0 1-52 0V50Z"/><path d="M80 55h6a11 11 0 0 1 0 22h-6"/><path d="M45 22c-5 8 5 10 0 18M59 18c-5 8 5 10 0 18M73 22c-5 8 5 10 0 18"/><path d="M42 66c5 8 11 11 19 11s14-3 19-11" opacity=".5"/><path d="M20 106h72" opacity=".4"/></svg>`,
  flatwhite: `<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="57" cy="62" r="36"/><circle cx="57" cy="62" r="27" opacity=".5"/><path d="M57 44c10 7 17 15 17 24 0 8-8 13-17 13s-17-5-17-13c0-9 7-17 17-24Z" opacity=".85"/><path d="M93 50h5a12 12 0 0 1 0 24h-5"/><path d="M20 106h74" opacity=".4"/><path d="M48 11c-3 5 3 6 0 11M65 9c-3 5 3 6 0 11" opacity=".6"/></svg>`,
  coldbrew: `<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M38 26h44l-6 78H44l-6-78Z"/><path d="M36 42h48" opacity=".6"/><circle cx="52" cy="58" r="7" opacity=".55"/><circle cx="69" cy="72" r="6" opacity=".55"/><path d="M49 86c7 5 15 5 22 0" opacity=".5"/><path d="M56 12v10M70 9l-2 12" opacity=".7"/><path d="M30 110h60" opacity=".4"/></svg>`,
  affogato: `<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M40 46h40l-5 58H45l-5-58Z"/><circle cx="60" cy="36" r="17"/><path d="M49 58c6 6 16 6 22 0" opacity=".55"/><path d="M35 40c1-9 8-15 17-16" opacity=".5"/><path d="M34 110h52" opacity=".4"/><path d="M86 74c4 8-2 12 0 18" opacity=".55"/></svg>`,
  croissant: `<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M18 78c5-27 24-42 42-42s37 15 42 42c-11 6-25 9-42 9s-31-3-42-9Z"/><path d="M34 71c2-17 13-26 26-26s24 9 26 26" opacity=".5"/><path d="M46 44c-4 11-6 22-6 39M74 44c4 11 6 22 6 39" opacity=".5"/><path d="M18 78c8-1 14-4 18-8M102 78c-8-1-14-4-18-8" opacity=".5"/><path d="M30 102h60" opacity=".4"/></svg>`,
  cheesecake: `<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M22 68 58 40l38 20v24L60 102 22 92V68Z"/><path d="M22 68 60 84l36-24" opacity=".6"/><path d="M60 84v18" opacity=".45"/><circle cx="80" cy="38" r="7" opacity=".75"/><path d="M80 26c2-4 5-6 8-6" opacity=".65"/><path d="M34 82l10 4" opacity=".5"/></svg>`,
  toastie: `<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M22 58c0-9 9-14 16-11 5-10 21-10 26 0 14-3 26 4 26 15v32H22V58Z"/><path d="M40 74c2 6 8 6 10 0M57 74c2 6 8 6 10 0M74 74c2 6 8 6 10 0" opacity=".55"/><path d="M22 92h68" opacity=".45"/><path d="M34 47c4 2 9 2 13 0" opacity=".5"/></svg>`,
  combo: `<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="88" cy="26" r="9" opacity=".8"/><path d="M88 8v-3M106 26h3M102 12l3-3M74 12l-3-3M70 26h-3" opacity=".6"/><path d="M16 56h28v12a14 14 0 0 1-28 0V56Z"/><path d="M44 60h4a7 7 0 0 1 0 14h-4"/><path d="M26 32c-3 5 3 6 0 11M36 30c-3 5 3 6 0 11" opacity=".7"/><path d="M58 86c2-16 13-25 23-25s21 9 23 25c-7 4-14 5-23 5s-16-1-23-5Z"/><path d="M71 66c-2 6-3 12-3 21M91 66c2 6 3 12 3 21" opacity=".5"/><path d="M26 106h68" opacity=".4"/></svg>`,
  flight: `<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M12 58h24v10a12 12 0 0 1-24 0V58Z"/><path d="M36 61h3a6 6 0 0 1 0 12h-3"/><path d="M46 50h24v10a12 12 0 0 1-24 0V50Z"/><path d="M70 53h3a6 6 0 0 1 0 12h-3"/><path d="M80 58h24v10a12 12 0 0 1-24 0V58Z"/><path d="M104 61h2a6 6 0 0 1 0 12h-2"/><path d="M24 92h72" opacity=".4"/><path d="M20 34c-2 4 2 5 0 9M58 26c-2 4 2 5 0 9M96 34c-2 4 2 5 0 9" opacity=".7"/></svg>`,
};

const MENU = [
  { id: 'cardamom-latte', cat: 'coffee', label: 'Signature Coffee', name: 'Velvet Cardamom Latte', price: 340, desc: 'Double shot of Chikmagalur espresso, steamed oat milk, green cardamom and a whisper of raw cacao.', tag: 'Bestseller', kcal: '240 kcal', a: '#6b4023', b: '#22130a', art: 'mug' },
  { id: 'bandra-flat-white', cat: 'coffee', label: 'Signature Coffee', name: 'Bandra Flat White', price: 280, desc: 'Ristretto base, silky micro-foam and a nutty finish from our Tuesday roast. The regulars’ regular.', tag: 'House pour', kcal: '150 kcal', a: '#7a4a28', b: '#2a180d', art: 'flatwhite' },
  { id: 'cold-brew-tonic', cat: 'coffee', label: 'Signature Coffee', name: 'Cold Brew Tonic', price: 320, desc: '18-hour cold brew poured over orange tonic, ice and a burnt-orange peel. Bright, fizzy, dangerously drinkable.', tag: 'Seasonal', kcal: '90 kcal', a: '#4a3324', b: '#17100c', art: 'coldbrew' },
  { id: 'filter-kaapi-affogato', cat: 'coffee', label: 'Signature Coffee', name: 'Filter Kaapi Affogato', price: 300, desc: 'Madras-style filter decoction poured hot over vanilla bean gelato. Our little love letter to South India.', tag: 'Cult favourite', kcal: '280 kcal', a: '#5d3a21', b: '#1d110a', art: 'affogato' },
  { id: 'butter-croissant', cat: 'bakery', label: 'Fresh Bakery', name: 'Butter Croissant', price: 180, desc: 'Laminated by hand over two days with 82% French butter. Shatter-crisp outside, honeycombed inside.', tag: 'Baked at 7 AM', kcal: '310 kcal', a: '#8f5a2b', b: '#2f1a0c', art: 'croissant' },
  { id: 'burnt-basque', cat: 'bakery', label: 'Fresh Bakery', name: 'Burnt Basque Cheesecake', price: 360, desc: 'Caramelised on top, molten in the middle. Served with a spoon of slightly salted malai.', tag: 'Sells out by 4 PM', kcal: '420 kcal', a: '#a2632c', b: '#331d0d', art: 'cheesecake' },
  { id: 'chilli-cheese-toastie', cat: 'bakery', label: 'Fresh Bakery', name: 'Chilli Cheese Toastie', price: 260, desc: 'Sourdough, three cheeses, green chilli and roasted garlic butter pressed until the edges lace up.', tag: 'Kitchen special', kcal: '390 kcal', a: '#7c4a25', b: '#29170c', art: 'toastie' },
  { id: 'sunrise-combo', cat: 'combos', label: 'Combo', name: 'Sunrise Combo', price: 499, desc: 'Any signature coffee + butter croissant + a shot of fresh orange juice. The reason mornings exist.', tag: 'Save ₹121', kcal: 'Combo for 1', a: '#b1782f', b: '#2a170a', art: 'combo' },
  { id: 'roasters-flight', cat: 'combos', label: 'Combo', name: 'Roaster’s Tasting Flight', price: 549, desc: 'Three 90 ml pours — washed Chikmagalur, natural Coorg and our rotating guest estate — with tasting notes.', tag: 'For two to share', kcal: '3 pours', a: '#8c5a2b', b: '#20130b', art: 'flight' },
];
const findItem = (id) => MENU.find((m) => m.id === id);

/* =========================================================================
   PRELOADER + BOOT
   ========================================================================= */
function hidePreloader() {
  return new Promise((resolve) => {
    const pre = $('#preloader');
    const bar = $('#plBar');
    if (bar) {
      bar.style.transition = 'width 0.75s cubic-bezier(0.2,0.7,0.2,1)';
      requestAnimationFrame(() => { bar.style.width = '100%'; });
    }
    const finish = () => {
      if (!pre || pre.classList.contains('is-done')) { resolve(); return; }
      pre.classList.add('is-done');
      document.body.classList.add('is-loaded');
      setTimeout(resolve, 120);
    };
    if (reduceMotion) { finish(); return; }
    setTimeout(finish, 850);
  });
}

/* =========================================================================
   NAV
   ========================================================================= */
function initNav() {
  const nav = $('#nav');
  const burger = $('#hamburger');
  const links = $('#navLinks');
  if (!nav || !burger || !links) return;

  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 24);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const close = () => { links.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); };
  burger.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = links.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(open));
  });
  links.addEventListener('click', (e) => { if (e.target.closest('a, button')) close(); });
  document.addEventListener('click', (e) => { if (!e.target.closest('.nav')) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
}

/* =========================================================================
   OPEN / CLOSED STATUS (local time, 8 AM – 11 PM)
   ========================================================================= */
function initOpenStatus() {
  const now = new Date();
  const mins = now.getHours() * 60 + now.getMinutes();
  const isOpen = mins >= HOURS.open * 60 && mins < HOURS.close * 60;
  const pill = $('#openPill');
  const chip = $('#mapOpenChip');
  const heroLabel = $('#heroOpenLabel');
  if (pill) { pill.textContent = isOpen ? 'Open now' : 'Closed now'; pill.classList.toggle('is-closed', !isOpen); }
  if (chip) { chip.textContent = isOpen ? 'Open now' : 'Closed · opens 8 AM'; chip.classList.toggle('is-closed', !isOpen); }
  if (heroLabel) heroLabel.textContent = isOpen ? 'Open now · till 11 PM' : 'Opens at 8 AM';
}

/* =========================================================================
   HERO 3D — Coffee cup, saucer, rosetta latte art, floating beans & steam
   ========================================================================= */
function initCafe3D() {
  const canvas = $('#cafe3d');
  const stage = $('#heroStage');
  if (!canvas || !stage) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  } catch (err) {
    stage.classList.add('no-3d');
    canvas.style.display = 'none';
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
  camera.position.set(0, 1.55, 6.8);
  camera.lookAt(0, 0.72, 0);

  /* ---------- Lights ---------- */
  scene.add(new THREE.HemisphereLight(0xffe2bf, 0x241006, 0.75));

  const key = new THREE.DirectionalLight(0xffd9a8, 2.6);
  key.position.set(3.4, 5.2, 4.2);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.near = 1;
  key.shadow.camera.far = 16;
  key.shadow.camera.left = -3;
  key.shadow.camera.right = 3;
  key.shadow.camera.top = 3;
  key.shadow.camera.bottom = -3;
  key.shadow.bias = -0.0008;
  key.shadow.radius = 4;
  scene.add(key);

  const warmSpot = new THREE.PointLight(0xff9d45, 26, 16, 2);
  warmSpot.position.set(-3.4, 2.4, 3.2);
  scene.add(warmSpot);

  const rim = new THREE.DirectionalLight(0xff8e3d, 1.7);
  rim.position.set(-4, 2.2, -4);
  scene.add(rim);

  const coolFill = new THREE.PointLight(0x9cc4ff, 10, 14, 2);
  coolFill.position.set(3.6, 0.6, 1.8);
  scene.add(coolFill);

  /* ---------- Rig ---------- */
  const rig = new THREE.Group();
  rig.position.set(0, 0.78, 0);
  scene.add(rig);

  const cupGroup = new THREE.Group();
  cupGroup.position.set(0, -0.85, 0);
  rig.add(cupGroup);

  /* ---------- Materials ---------- */
  const ceramic = new THREE.MeshPhysicalMaterial({
    color: 0xf4e7d4, roughness: 0.34, metalness: 0.0,
    clearcoat: 0.65, clearcoatRoughness: 0.22, side: THREE.DoubleSide,
  });
  const gold = new THREE.MeshStandardMaterial({ color: 0xe3ad5a, metalness: 0.95, roughness: 0.24 });
  const cremaMat = new THREE.MeshStandardMaterial({ color: 0xf0dcc0, roughness: 0.6 });

  /* ---------- Cup body (lathe) ---------- */
  const profile = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.48, 0.0),
    new THREE.Vector2(0.53, 0.05),
    new THREE.Vector2(0.6, 0.32),
    new THREE.Vector2(0.74, 0.9),
    new THREE.Vector2(0.845, 1.44),
    new THREE.Vector2(0.85, 1.5),
    new THREE.Vector2(0.83, 1.53),
    new THREE.Vector2(0.795, 1.52),
    new THREE.Vector2(0.78, 1.44),
    new THREE.Vector2(0.7, 0.95),
    new THREE.Vector2(0.56, 0.42),
    new THREE.Vector2(0.46, 0.2),
    new THREE.Vector2(0.0, 0.17),
  ];
  const cup = new THREE.Mesh(new THREE.LatheGeometry(profile, 72), ceramic);
  cup.castShadow = true;
  cupGroup.add(cup);

  /* ---------- Handle ---------- */
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.37, 0.078, 22, 56, Math.PI * 1.22), ceramic);
  handle.position.set(1.0, 0.93, 0);
  handle.rotation.z = -Math.PI * 0.61;
  handle.castShadow = true;
  cupGroup.add(handle);

  /* ---------- Gold rim + band ---------- */
  const band = new THREE.Mesh(new THREE.TorusGeometry(0.848, 0.02, 12, 96), gold);
  band.position.y = 1.36;
  band.rotation.x = Math.PI / 2;
  cupGroup.add(band);

  const lip = new THREE.Mesh(new THREE.TorusGeometry(0.838, 0.026, 14, 96), gold);
  lip.position.y = 1.535;
  lip.rotation.x = Math.PI / 2;
  cupGroup.add(lip);

  /* ---------- Coffee surface with latte-art texture ---------- */
  function makeCoffeeTexture() {
    const c = document.createElement('canvas');
    c.width = c.height = 512;
    const x = c.getContext('2d');
    const g = x.createRadialGradient(256, 256, 16, 256, 256, 256);
    g.addColorStop(0, '#b47440');
    g.addColorStop(0.5, '#8d5226');
    g.addColorStop(0.86, '#6a3b1a');
    g.addColorStop(1, '#472510');
    x.fillStyle = g;
    x.fillRect(0, 0, 512, 512);

    for (let i = 0; i < 7; i++) {
      x.beginPath();
      x.arc(256 + Math.sin(i * 1.7) * 10, 256 + Math.cos(i * 2.1) * 10, 158 + i * 12, i * 0.7, i * 0.7 + 2.1);
      x.strokeStyle = `rgba(234, 198, 152, ${0.11 - i * 0.01})`;
      x.lineWidth = 11 - i;
      x.stroke();
    }

    // Heart latte art
    x.save();
    x.translate(256, 250);
    x.fillStyle = 'rgba(250, 238, 219, 0.94)';
    x.beginPath();
    x.moveTo(0, 124);
    x.bezierCurveTo(-146, 12, -130, -116, -46, -114);
    x.bezierCurveTo(-14, -112, 0, -86, 0, -62);
    x.bezierCurveTo(0, -86, 14, -112, 46, -114);
    x.bezierCurveTo(130, -116, 146, 12, 0, 124);
    x.fill();
    x.strokeStyle = 'rgba(186, 122, 64, 0.55)';
    x.lineWidth = 9;
    x.lineCap = 'round';
    x.beginPath();
    x.moveTo(0, 92);
    x.bezierCurveTo(-56, 20, -56, -58, -20, -68);
    x.stroke();
    x.beginPath();
    x.moveTo(0, 92);
    x.bezierCurveTo(56, 20, 56, -58, 20, -68);
    x.stroke();
    x.restore();

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    return tex;
  }
  const crema = new THREE.Mesh(new THREE.CircleGeometry(0.762, 72), new THREE.MeshStandardMaterial({
    map: makeCoffeeTexture(), roughness: 0.32, metalness: 0.0,
  }));
  crema.rotation.x = -Math.PI / 2;
  crema.position.y = 1.4;
  cupGroup.add(crema);

  const foamRing = new THREE.Mesh(new THREE.TorusGeometry(0.757, 0.022, 10, 80), cremaMat);
  foamRing.rotation.x = Math.PI / 2;
  foamRing.position.y = 1.405;
  cupGroup.add(foamRing);

  /* ---------- Saucer ---------- */
  const saucerProfile = [
    new THREE.Vector2(0.0, 0.02),
    new THREE.Vector2(0.85, 0.0),
    new THREE.Vector2(1.18, 0.04),
    new THREE.Vector2(1.38, 0.13),
    new THREE.Vector2(1.46, 0.2),
    new THREE.Vector2(1.44, 0.225),
    new THREE.Vector2(1.3, 0.17),
    new THREE.Vector2(1.05, 0.105),
    new THREE.Vector2(0.62, 0.085),
    new THREE.Vector2(0.0, 0.12),
  ];
  const saucer = new THREE.Mesh(new THREE.LatheGeometry(saucerProfile, 96), ceramic);
  saucer.position.y = 0.0;
  saucer.receiveShadow = true;
  saucer.castShadow = true;
  cupGroup.add(saucer);

  const saucerRim = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.016, 10, 110), gold);
  saucerRim.position.y = 0.212;
  saucerRim.rotation.x = Math.PI / 2;
  cupGroup.add(saucerRim);

  /* ---------- Soft dot texture (steam + dust) ---------- */
  function makeSoftDot() {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const x = c.getContext('2d');
    const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.35, 'rgba(255,255,255,0.55)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g;
    x.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  }
  const softDot = makeSoftDot();

  /* ---------- Steam particles ---------- */
  const STEAM_COUNT = 46;
  const steamPositions = new Float32Array(STEAM_COUNT * 3);
  const steamSeeds = [];
  for (let i = 0; i < STEAM_COUNT; i++) {
    steamSeeds.push({
      life: Math.random(),
      speed: 0.16 + Math.random() * 0.2,
      drift: 0.16 + Math.random() * 0.26,
      phase: Math.random() * Math.PI * 2,
      radius: Math.random() * 0.42,
      angle: Math.random() * Math.PI * 2,
      baseY: 1.46 + Math.random() * 0.15,
    });
  }
  const steamGeo = new THREE.BufferGeometry();
  steamGeo.setAttribute('position', new THREE.BufferAttribute(steamPositions, 3));
  const steam = new THREE.Points(steamGeo, new THREE.PointsMaterial({
    map: softDot, color: 0xfff0da, size: 0.44, transparent: true, opacity: 0.22,
    depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true,
  }));
  cupGroup.add(steam);

  /* ---------- Floating coffee beans ---------- */
  const beanMats = [0x4b2a15, 0x5c351a, 0x3b2010, 0x6a3e1e].map((col) =>
    new THREE.MeshStandardMaterial({ color: col, roughness: 0.62, metalness: 0.05 })
  );
  const creaseMat = new THREE.MeshStandardMaterial({ color: 0x24120a, roughness: 0.8 });
  const BEAN_COUNT = 20;
  const beans = [];
  const beanGeo = new THREE.SphereGeometry(1, 24, 16);
  const creaseGeo = new THREE.TorusGeometry(1, 0.085, 8, 28, Math.PI);

  for (let i = 0; i < BEAN_COUNT; i++) {
    const bean = new THREE.Group();
    const shell = new THREE.Mesh(beanGeo, beanMats[i % beanMats.length]);
    const s = 0.15 + Math.random() * 0.075;
    shell.scale.set(s * 1.22, s * 0.76, s * 0.92);
    bean.add(shell);
    const crease = new THREE.Mesh(creaseGeo, creaseMat);
    crease.scale.set(s * 1.08, s * 0.7, s * 0.9);
    crease.position.y = -s * 0.08;
    shell.add(crease);

    const radius = 1.42 + Math.random() * 0.62;
    const angle = (i / BEAN_COUNT) * Math.PI * 2 + Math.random() * 0.5;
    bean.userData = {
      radius, angle,
      baseY: -0.12 + Math.random() * 1.25,
      orbit: (Math.random() > 0.35 ? 1 : -1) * (0.09 + Math.random() * 0.13),
      bobAmp: 0.07 + Math.random() * 0.1,
      bobSpeed: 0.5 + Math.random() * 0.7,
      phase: Math.random() * Math.PI * 2,
      rx: 0.2 + Math.random() * 0.6,
      ry: 0.15 + Math.random() * 0.5,
      rz: (Math.random() - 0.5) * 0.4,
    };
    bean.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
    rig.add(bean);
    beans.push(bean);
  }

  /* ---------- Warm dust motes ---------- */
  const DUST_COUNT = 70;
  const dustPositions = new Float32Array(DUST_COUNT * 3);
  const dustBase = [];
  for (let i = 0; i < DUST_COUNT; i++) {
    const r = 1.2 + Math.random() * 2.2;
    const a = Math.random() * Math.PI * 2;
    dustBase.push({ x: Math.cos(a) * r, y: -1.4 + Math.random() * 3.6, z: Math.sin(a) * r * 0.7 - 0.4, phase: Math.random() * 6.28 });
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
  const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({
    map: softDot, color: 0xffc574, size: 0.11, transparent: true, opacity: 0.55,
    depthWrite: false, blending: THREE.AdditiveBlending,
  }));
  scene.add(dust);

  /* ---------- Interaction state ---------- */
  const pointer = { x: 0, y: 0 };
  const smooth = { x: 0, y: 0, scroll: 0 };
  let heroVisible = true;
  let inView = true;
  let baseDist = 6.8;

  const onPointerMove = (e) => {
    if (!heroVisible) return;
    const nx = (e.clientX / window.innerWidth) * 2 - 1;
    const ny = (e.clientY / window.innerHeight) * 2 - 1;
    pointer.x = Math.max(-1, Math.min(1, nx));
    pointer.y = Math.max(-1, Math.min(1, ny));
    if (reduceMotion) renderer.render(scene, camera);
  };
  window.addEventListener('pointermove', onPointerMove, { passive: true });

  const onScroll = () => {
    const vh = window.innerHeight || 1;
    smooth.scroll = Math.max(0, Math.min(1, window.scrollY / vh));
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      entries.forEach((en) => { heroVisible = en.isIntersecting; });
    }, { threshold: 0.02 }).observe(stage);
    new IntersectionObserver((entries) => {
      entries.forEach((en) => { inView = en.isIntersecting; });
    }, { threshold: 0.01 }).observe(canvas);
  }

  /* ---------- Resize ---------- */
  function resize() {
    const w = Math.max(1, stage.clientWidth);
    const h = Math.max(1, stage.clientHeight);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const fit = Math.max(1, Math.pow(0.95 / camera.aspect, 0.85));
    baseDist = 6.8 * Math.min(fit, 1.95);
    camera.position.z = baseDist;
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }
  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(stage);
  window.addEventListener('resize', resize);
  resize();

  /* ---------- Update ---------- */
  function update(dt, t) {
    const k = reduceMotion ? 1 : 1 - Math.pow(0.002, dt);
    smooth.x += (pointer.x - smooth.x) * k;
    smooth.y += (pointer.y - smooth.y) * k;

    const sc = smooth.scroll;
    rig.rotation.y = smooth.x * 0.6 + Math.sin(t * 0.42) * 0.1 + sc * 1.5;
    rig.rotation.x = -smooth.y * 0.18 + Math.sin(t * 0.31) * 0.025;
    rig.rotation.z = -smooth.x * 0.035;
    rig.position.y = 0.78 - sc * 0.55;

    camera.position.x = smooth.x * 0.28;
    camera.position.y = 1.55 - smooth.y * 0.12 + sc * 0.25;
    camera.lookAt(0, 0.72 - sc * 0.2, 0);

    // Beans orbit + bob + tumble
    for (let i = 0; i < beans.length; i++) {
      const b = beans[i];
      const u = b.userData;
      const a = u.angle + t * u.orbit;
      b.position.set(
        Math.cos(a) * u.radius,
        u.baseY + Math.sin(t * u.bobSpeed + u.phase) * u.bobAmp,
        Math.sin(a) * u.radius * 0.72
      );
      b.rotation.x += dt * u.rx;
      b.rotation.y += dt * u.ry;
      b.rotation.z += dt * u.rz;
    }

    // Steam rising
    const pos = steamGeo.attributes.position.array;
    for (let i = 0; i < STEAM_COUNT; i++) {
      const s = steamSeeds[i];
      s.life += dt * s.speed;
      if (s.life > 1) s.life -= 1;
      const rise = s.life * 1.25;
      const spread = 0.25 + s.life * 0.55;
      const ang = s.angle + t * 0.3 + s.life * 1.4;
      pos[i * 3] = Math.cos(ang) * (s.radius * 0.35 + spread * 0.35);
      pos[i * 3 + 1] = s.baseY + rise;
      pos[i * 3 + 2] = Math.sin(ang) * 0.22 + Math.sin(t * 0.8 + s.phase) * s.drift * 0.35;
    }
    steamGeo.attributes.position.needsUpdate = true;
    steam.material.opacity = 0.2;

    // Warm dust drift
    const dpos = dustGeo.attributes.position.array;
    for (let i = 0; i < DUST_COUNT; i++) {
      const d = dustBase[i];
      dpos[i * 3] = d.x + Math.sin(t * 0.22 + d.phase) * 0.22;
      dpos[i * 3 + 1] = d.y + Math.sin(t * 0.34 + d.phase * 1.7) * 0.28;
      dpos[i * 3 + 2] = d.z + Math.cos(t * 0.19 + d.phase) * 0.16;
    }
    dustGeo.attributes.position.needsUpdate = true;

    warmSpot.intensity = 24 + Math.sin(t * 1.6) * 3;
  }

  if (reduceMotion) {
    update(0.016, 0.6);
    renderer.render(scene, camera);
    return;
  }

  let last = performance.now();
  let elapsed = 0;
  function tick(now) {
    requestAnimationFrame(tick);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!inView || document.hidden) return;
    elapsed += dt;
    update(dt, elapsed);
    renderer.render(scene, camera);
  }
  requestAnimationFrame(tick);

  // Stop rendering if context is lost, try to recover gracefully
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    stage.classList.add('no-3d');
    canvas.style.display = 'none';
  });
}

/* =========================================================================
   HERO INTRO (GSAP, optional)
   ========================================================================= */
function initHeroIntro() {
  if (reduceMotion || !window.gsap) return;
  const gsap = window.gsap;
  gsap.fromTo('.hero-el', { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.09, ease: 'power3.out', delay: 0.05, clearProps: 'transform' });
  gsap.fromTo('.float-card', { opacity: 0 }, { opacity: 1, duration: 0.9, stagger: 0.16, delay: 0.45, clearProps: 'opacity' });
  gsap.fromTo('#cafe3d', { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 1.2, ease: 'power2.out', delay: 0.1, clearProps: 'transform,opacity' });
  if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);
}

/* =========================================================================
   REVEAL ON SCROLL + COUNTERS
   ========================================================================= */
function initReveal() {
  const els = $$('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('in'));
    $$('[data-count]').forEach((el) => { el.textContent = el.dataset.count; });
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add('in');
      io.unobserve(en.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  els.forEach((el) => io.observe(el));

  $$('[data-count]').forEach((el) => {
    const target = Number(el.dataset.count) || 0;
    const run = () => {
      const start = performance.now();
      const dur = 1400;
      const step = (now) => {
        const p = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = String(Math.round(target * eased));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const cIO = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { run(); cIO.disconnect(); }
      });
    }, { threshold: 0.4 });
    cIO.observe(el);
  });
}

/* =========================================================================
   TOAST
   ========================================================================= */
let toastTimer = null;
function toast(msg) {
  const t = $('#toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('is-show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('is-show'), 2400);
}

/* =========================================================================
   MENU RENDER + FILTER + SCROLL-DRIVEN PIN
   ========================================================================= */
let menuST = null;
let currentFilter = 'all';

function renderMenu() {
  const track = $('#menuTrack');
  if (!track) return;
  track.innerHTML = MENU.map((item) => `
    <article class="m-card" data-cat="${item.cat}" data-id="${item.id}">
      <div class="m-art" style="--a:${item.a};--b:${item.b}">
        <span class="m-tag">${item.tag}</span>
        ${ART[item.art] || ART.mug}
        <span class="m-kcal">${item.kcal}</span>
      </div>
      <div class="m-info">
        <span class="m-cat">${item.label}</span>
        <div class="m-row">
          <h3>${item.name}</h3>
          <span class="m-price">${formatINR(item.price)}</span>
        </div>
        <p>${item.desc}</p>
        <button class="m-add" type="button" data-add="${item.id}" aria-label="Add ${item.name} to your order">
          <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M10 4v12M4 10h12"/></svg>
          <span>Add to order</span>
        </button>
      </div>
    </article>
  `).join('');
}

function applyFilter(cat, { rebuild = true } = {}) {
  currentFilter = cat;
  $$('#menuTabs .chip').forEach((chip) => {
    const active = chip.dataset.filter === cat;
    chip.classList.toggle('is-active', active);
    chip.setAttribute('aria-selected', String(active));
  });
  $$('#menuTrack .m-card').forEach((card) => {
    card.hidden = !(cat === 'all' || card.dataset.cat === cat);
  });
  const vp = $('#menuViewport');
  if (vp) vp.scrollLeft = 0;
  if (rebuild && typeof window.__rebuildMenuScroll === 'function') window.__rebuildMenuScroll(true);
}

function initMenuScroll() {
  const isDesktop = () => window.innerWidth > 1020 && !!window.ScrollTrigger && !!window.gsap;

  function killScroll() {
    if (menuST) {
      try { menuST.scrollTrigger && menuST.scrollTrigger.kill(); } catch (e) {}
      try { menuST.kill(); } catch (e) {}
      menuST = null;
    }
    const track = $('#menuTrack');
    if (track && window.gsap) window.gsap.set(track, { clearProps: 'transform' });
  }

  function buildScroll() {
    killScroll();
    if (!isDesktop()) return;
    const menu = $('#menu');
    const track = $('#menuTrack');
    const viewport = $('#menuViewport');
    const progress = $('#menuProgress');
    if (!menu || !track || !viewport) return;

    const getDist = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
    const dist = getDist();
    if (dist < 30) return; // Everything fits — no need to pin

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    menuST = gsap.to(track, {
      x: () => -getDist(),
      ease: 'none',
      scrollTrigger: {
        trigger: menu,
        start: 'top top',
        end: () => '+=' + Math.round(getDist() + window.innerHeight * 0.55),
        pin: true,
        scrub: 0.8,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          if (progress) progress.style.width = (12 + self.progress * 88).toFixed(1) + '%';
        },
        onRefresh: (self) => {
          if (progress) progress.style.width = (12 + self.progress * 88).toFixed(1) + '%';
        },
      },
    });
  }

  function rebuildMenuScroll(jump = false) {
    if (!window.gsap || !window.ScrollTrigger) {
      const track = $('#menuTrack');
      if (track) track.style.transform = '';
      return;
    }
    const menu = $('#menu');
    // Remember where the pin started so we can land cleanly on it (only when the user changed a filter)
    const startY = menuST && menuST.scrollTrigger && menuST.scrollTrigger.pin ? menuST.scrollTrigger.start : null;
    killScroll();
    if (jump && startY != null && menu) {
      window.scrollTo({ top: Math.max(0, startY), behavior: 'instant' });
    }
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        buildScroll();
        window.ScrollTrigger.refresh();
        if (jump && startY != null && menuST && menuST.scrollTrigger) {
          const y = menuST.scrollTrigger.start;
          window.scrollTo({ top: Math.max(0, y), behavior: 'instant' });
        }
      });
    });
  }

  window.__rebuildMenuScroll = rebuildMenuScroll;

  // Tabs
  const tabs = $('#menuTabs');
  if (tabs) {
    tabs.addEventListener('click', (e) => {
      const chip = e.target.closest('.chip');
      if (!chip) return;
      applyFilter(chip.dataset.filter || 'all');
    });
  }

  // Initial build after layout + fonts
  const boot = () => { buildScroll(); if (window.ScrollTrigger) window.ScrollTrigger.refresh(); };
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => setTimeout(boot, 60));
  }
  window.addEventListener('load', () => setTimeout(boot, 120));
  setTimeout(boot, 500);

  // Breakpoint changes
  let lastDesktop = window.innerWidth > 1020;
  let resizeTimer = null;
  window.addEventListener('resize', () => {
    const nowDesktop = window.innerWidth > 1020;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (nowDesktop !== lastDesktop) {
        lastDesktop = nowDesktop;
        rebuildMenuScroll();
      } else if (nowDesktop && window.ScrollTrigger) {
        window.ScrollTrigger.refresh();
      }
    }, 220);
  });
}

/* =========================================================================
   ORDER TRAY (menu → WhatsApp)
   ========================================================================= */
const tray = new Map();

function buildOrderMessage() {
  let count = 0;
  let total = 0;
  const lines = [];
  tray.forEach((qty, id) => {
    const item = findItem(id);
    if (!item || qty <= 0) return;
    count += qty;
    total += item.price * qty;
    lines.push(`• ${qty} × ${item.name} — ${formatINR(item.price * qty)}`);
  });
  if (!lines.length) {
    return "Hi Brew & Bloom! I'd like to place an order. Please share today's specials and availability.";
  }
  return [
    'Hi Brew & Bloom! I’d like to place an order:',
    ...lines,
    '',
    `Items: ${count}  |  Total: ${formatINR(total)}`,
    'Pickup or delivery: ',
    'Name: ',
    'Delivery address (if delivery): ',
  ].join('\n');
}

function loadTray() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return;
    parsed.forEach(([id, qty]) => {
      if (findItem(id) && Number(qty) > 0) tray.set(id, Math.min(20, Math.floor(Number(qty))));
    });
  } catch (e) { /* storage unavailable — ignore */ }
}
function saveTray() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(tray.entries()))); } catch (e) {}
}

function renderTray() {
  const trayEl = $('#orderTray');
  const trayCount = $('#trayCount');
  const trayTotal = $('#trayTotal');
  const traySend = $('#traySend');
  if (!trayEl) return;

  let count = 0;
  let total = 0;
  tray.forEach((qty, id) => {
    const item = findItem(id);
    if (!item) return;
    count += qty;
    total += item.price * qty;
  });

  if (count === 0) {
    trayEl.hidden = true;
    document.body.classList.remove('has-tray');
  } else {
    if (trayEl.hidden) {
      trayEl.hidden = false;
      // retrigger entrance animation
      trayEl.style.animation = 'none';
      void trayEl.offsetHeight;
      trayEl.style.animation = '';
    }
    document.body.classList.add('has-tray');
  }
  if (trayCount) trayCount.textContent = count === 1 ? '1 item' : `${count} items`;
  if (trayTotal) trayTotal.textContent = formatINR(total);

  const url = waLink(WA_CAFE, buildOrderMessage());
  $$('[data-wa-order]').forEach((a) => {
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener';
  });
  if (traySend) {
    traySend.href = url;
    traySend.target = '_blank';
    traySend.rel = 'noopener';
  }
}

function addToTray(id) {
  const item = findItem(id);
  if (!item) return;
  tray.set(id, Math.min(20, (tray.get(id) || 0) + 1));
  saveTray();
  renderTray();
  toast(`${item.name} added · ${formatINR(item.price)}`);
}

function initOrder() {
  loadTray();
  renderTray();

  const istLink = $('[data-wa-ist]');
  if (istLink) {
    istLink.href = waLink(IST_PHONE, IST_MSG);
    istLink.target = '_blank';
    istLink.rel = 'noopener';
  }

  // Delegate "Add to order" clicks (cards are re-rendered but buttons persist after renderMenu)
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-add]');
    if (!btn) return;
    addToTray(btn.dataset.add);

    const label = btn.querySelector('span');
    if (!btn.classList.contains('is-added') && label) {
      btn.classList.add('is-added');
      label.textContent = 'Added ✓';
      setTimeout(() => {
        btn.classList.remove('is-added');
        label.textContent = 'Add to order';
      }, 1300);
    }
  });

  const clear = $('#trayClear');
  if (clear) {
    clear.addEventListener('click', () => {
      tray.clear();
      saveTray();
      renderTray();
      toast('Order tray cleared');
    });
  }
}

/* =========================================================================
   BOOKING MODAL
   ========================================================================= */
function initBooking() {
  const modal = $('#bookingModal');
  if (!modal) return;
  const panel = $('.modal-panel', modal);
  const formWrap = $('#bookingFormWrap');
  const form = $('#bookingForm');
  const success = $('#bookingSuccess');
  const summary = $('#bookingSummary');
  const waBtn = $('#bookingWaLink');
  const again = $('#bookingAgain');
  const dateInput = $('#bkDate');
  let lastFocus = null;

  // today's local date (YYYY-MM-DD) as minimum
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dd = String(today.getDate()).padStart(2, '0');
  const todayStr = `${yyyy}-${mm}-${dd}`;
  if (dateInput) dateInput.min = todayStr;

  const focusables = () => $$('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])', panel)
    .filter((el) => el.offsetParent !== null);

  function openModal(opener) {
    lastFocus = opener || document.activeElement;
    if (formWrap && success) {
      formWrap.hidden = false;
      success.hidden = true;
    }
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
    clearErrors();
    setTimeout(() => {
      const first = $('#bkName');
      if (first) first.focus({ preventScroll: true });
      else panel.focus();
    }, 120);
  }

  function closeModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus({ preventScroll: true });
  }

  document.addEventListener('click', (e) => {
    const opener = e.target.closest('[data-open-booking]');
    if (opener) {
      e.preventDefault();
      openModal(opener);
      return;
    }
    if (e.target.closest('[data-close-booking]')) {
      e.preventDefault();
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('is-open')) return;
    if (e.key === 'Escape') { e.preventDefault(); closeModal(); return; }
    if (e.key === 'Tab') {
      const list = focusables();
      if (!list.length) return;
      const first = list[0];
      const last = list[list.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      else if (!panel.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---------- Validation helpers ---------- */
  function setError(input, msg) {
    const field = input.closest('.field');
    const err = $(`.err[data-err="${input.id}"]`);
    if (field) field.classList.toggle('has-error', !!msg);
    if (err) err.textContent = msg || '';
    if (msg) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
  }
  function clearErrors() {
    $$('.field.has-error', form).forEach((f) => f.classList.remove('has-error'));
    $$('.err', form).forEach((e) => { e.textContent = ''; });
    $$('[aria-invalid]', form).forEach((e) => e.removeAttribute('aria-invalid'));
  }

  function normalizePhone(raw) {
    let d = String(raw || '').replace(/\D/g, '');
    if (d.length === 12 && d.startsWith('91')) d = d.slice(2);
    else if (d.length === 11 && d.startsWith('0')) d = d.slice(1);
    else if (d.length === 10 && d.startsWith('0')) d = d.slice(1);
    return d;
  }

  function formatTime12(t) {
    const [hStr, m] = String(t).split(':');
    const h = Number(hStr);
    const suffix = h >= 12 ? 'PM' : 'AM';
    const hh = h % 12 === 0 ? 12 : h % 12;
    return `${hh}:${m || '00'} ${suffix}`;
  }
  function formatDateLong(d) {
    const dt = new Date(`${d}T12:00:00`);
    if (isNaN(dt.getTime())) return d;
    return dt.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
  }

  // Live error clearing
  if (form) {
    form.addEventListener('input', (e) => {
      if (e.target && e.target.id) setError(e.target, '');
    });
  }

  function validate() {
    let ok = true;
    const name = $('#bkName');
    const phone = $('#bkPhone');
    const date = $('#bkDate');
    const time = $('#bkTime');

    clearErrors();
    if (name.value.trim().length < 2) { setError(name, 'Please tell us your name.'); ok = false; }
    const digits = normalizePhone(phone.value);
    if (!/^[6-9]\d{9}$/.test(digits)) { setError(phone, 'Enter a valid 10-digit Indian mobile number.'); ok = false; }
    if (!date.value) { setError(date, 'Pick a date.'); ok = false; }
    else if (date.value < todayStr) { setError(date, 'Pick today or a future date.'); ok = false; }
    if (!time.value) { setError(time, 'Pick a time.'); ok = false; }
    else {
      const [h, m] = time.value.split(':').map(Number);
      const mins = h * 60 + (m || 0);
      if (mins < HOURS.open * 60 || mins > 22 * 60) { setError(time, 'We take bookings between 8 AM and 10 PM.'); ok = false; }
    }
    if (!ok) {
      const firstErr = $('.field.has-error input, .field.has-error select', form);
      if (firstErr) firstErr.focus({ preventScroll: false });
    }
    return ok;
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validate()) return;

      const name = $('#bkName').value.trim();
      const phone = normalizePhone($('#bkPhone').value);
      const date = $('#bkDate').value;
      const time = $('#bkTime').value;
      const guests = $('#bkGuests').value;
      const seating = $('#bkSeating').value;
      const occasion = $('#bkOccasion').value;
      const notes = $('#bkNotes').value.trim();

      const dateLong = formatDateLong(date);
      const time12 = formatTime12(time);
      const guestsLabel = guests === '7+' ? '7+ (group booking)' : `${guests} ${guests === '1' ? 'person' : 'people'}`;

      const rows = [
        ['Name', name],
        ['WhatsApp', `+91 ${phone}`],
        ['Date', dateLong],
        ['Time', time12],
        ['Guests', guestsLabel],
        ['Seating', seating],
        ['Occasion', occasion],
      ];
      if (notes) rows.push(['Notes', notes]);

      const message = [
        'Hi Brew & Bloom! I’d like to book a table:',
        ...rows.map(([k, v]) => `• ${k}: ${v}`),
        '',
        'Please confirm my reservation. Thank you!',
      ].join('\n');

      const url = waLink(WA_CAFE, message);
      if (summary) {
        summary.innerHTML = rows.map(([k, v]) =>
          `<div class="sum-row"><span>${k}</span><span>${String(v).replace(/[<>&]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c]))}</span></div>`
        ).join('');
      }
      if (waBtn) {
        waBtn.href = url;
        waBtn.target = '_blank';
        waBtn.rel = 'noopener';
      }
      if (formWrap) formWrap.hidden = true;
      if (success) success.hidden = false;
      panel.scrollTop = 0;

      // Open WhatsApp in a new tab; if blocked, the success panel button is still there
      try { window.open(url, '_blank', 'noopener'); } catch (err) {}
      if (waBtn) setTimeout(() => waBtn.focus({ preventScroll: true }), 80);
    });
  }

  if (again) {
    again.addEventListener('click', () => {
      if (form) form.reset();
      clearErrors();
      if ($('#bkTime')) $('#bkTime').value = '19:00';
      if (success) success.hidden = true;
      if (formWrap) formWrap.hidden = false;
      const first = $('#bkName');
      if (first) first.focus({ preventScroll: true });
    });
  }
}

/* =========================================================================
   BOOT
   ========================================================================= */
async function boot() {
  initNav();
  initOpenStatus();
  renderMenu();
  initMenuScroll();
  initOrder();
  initBooking();
  initReveal();
  initCafe3D();

  // Wait for GSAP scripts (deferred classic scripts) to be ready, but never block the site
  const gsapReady = new Promise((resolve) => {
    if (window.gsap && window.ScrollTrigger) { resolve(true); return; }
    let tries = 0;
    const iv = setInterval(() => {
      tries += 1;
      if (window.gsap && window.ScrollTrigger) { clearInterval(iv); resolve(true); }
      else if (tries > 40) { clearInterval(iv); resolve(false); }
    }, 100);
  });

  await hidePreloader();
  const ok = await gsapReady;
  if (ok) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    if (typeof window.__rebuildMenuScroll === 'function') {
      // Rebuild now that ScrollTrigger is definitely available
      window.__rebuildMenuScroll();
    }
  }
  initHeroIntro();
}

boot();
