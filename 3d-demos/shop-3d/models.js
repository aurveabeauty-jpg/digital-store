/* ==========================================================================
   KINETIQ — procedural 3D products (no model files, no external images)
   Each builder returns { group, materials, initial } so the scene can apply
   colourways and reset the turntable angle per model.
   ========================================================================== */
import * as THREE from 'three';

const std = (color, opts = {}) =>
  new THREE.MeshStandardMaterial({ color, roughness: 0.62, metalness: 0.08, ...opts });

const slot = (mat, key, emissive = false) => {
  mat.userData.slot = key;
  mat.userData.emissive = emissive;
  return mat;
};

/** Recolour every material that maps to a key in `hex`. */
export function applyHex(model, hex = {}) {
  model.materials.forEach((m) => {
    const c = hex[m.userData.slot];
    if (!c) return;
    m.color.set(c);
    if (m.userData.emissive) m.emissive.set(c);
  });
}

function extrude(shape, depth, bevel = 0.05, curveSegments = 18) {
  const g = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 3,
    curveSegments,
  });
  g.translate(0, 0, -depth / 2);
  return g;
}

/* --------------------------------------------------------------------------
   1. AERO RUNNER V2 — extruded side profile + accent speed stripe + laces
   -------------------------------------------------------------------------- */
export function createSneaker() {
  const group = new THREE.Group();

  const soleMat = slot(std('#f2efe7', { roughness: 0.55 }), 'sole');
  const upperMat = slot(std('#17181b', { roughness: 0.82 }), 'upper');
  const accentMat = slot(std('#c8ff2e', { roughness: 0.4, metalness: 0.15, emissiveIntensity: 0.5 }), 'accent', true);
  const toeMat = slot(std('#2b2d33', { roughness: 0.7 }), 'toe');
  const laceMat = std('#f4f1e8', { roughness: 0.95 });

  // Sole
  const sole = new THREE.Shape();
  sole.moveTo(-1.2, 0.0);
  sole.quadraticCurveTo(-1.32, 0.02, -1.3, 0.2);
  sole.quadraticCurveTo(-1.28, 0.32, -1.05, 0.33);
  sole.lineTo(0.9, 0.31);
  sole.quadraticCurveTo(1.3, 0.31, 1.36, 0.4);
  sole.quadraticCurveTo(1.4, 0.26, 1.25, 0.12);
  sole.quadraticCurveTo(1.1, 0.0, 0.85, 0.0);
  sole.lineTo(-1.2, 0.0);
  const soleMesh = new THREE.Mesh(extrude(sole, 0.92, 0.06), soleMat);
  soleMesh.position.z = 0;
  group.add(soleMesh);

  // Midsole stripe (thin accent line sandwiched above the outsole)
  const mid = new THREE.Shape();
  mid.moveTo(-1.18, 0.22);
  mid.lineTo(1.12, 0.2);
  mid.quadraticCurveTo(1.32, 0.22, 1.36, 0.34);
  mid.lineTo(1.36, 0.4);
  mid.quadraticCurveTo(1.3, 0.31, 0.9, 0.31);
  mid.lineTo(-1.05, 0.33);
  mid.quadraticCurveTo(-1.28, 0.32, -1.3, 0.2);
  mid.lineTo(-1.18, 0.22);
  const midMesh = new THREE.Mesh(extrude(mid, 0.96, 0.015), accentMat);
  group.add(midMesh);

  // Upper
  const up = new THREE.Shape();
  up.moveTo(1.15, 0.3);
  up.lineTo(-1.15, 0.3);
  up.lineTo(-1.2, 0.84);
  up.quadraticCurveTo(-1.18, 1.1, -0.86, 1.1);
  up.quadraticCurveTo(-0.55, 1.1, -0.36, 0.95);
  up.lineTo(0.05, 0.85);
  up.quadraticCurveTo(0.5, 0.75, 0.9, 0.52);
  up.quadraticCurveTo(1.15, 0.42, 1.15, 0.3);
  const upperMesh = new THREE.Mesh(extrude(up, 0.8, 0.075), upperMat);
  group.add(upperMesh);

  // Toe cap
  const toe = new THREE.Mesh(new THREE.SphereGeometry(0.5, 36, 24), toeMat);
  toe.scale.set(0.5, 0.3, 0.44);
  toe.position.set(1.0, 0.44, 0);
  group.add(toe);

  // Heel counter + pull tab
  const heel = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.5, 0.9), toeMat);
  heel.position.set(-1.1, 0.62, 0);
  group.add(heel);

  const tab = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.24, 0.32), accentMat);
  tab.position.set(-1.24, 0.94, 0);
  group.add(tab);

  const pull = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.032, 10, 24, Math.PI), accentMat);
  pull.position.set(-1.22, 1.02, 0);
  pull.rotation.y = Math.PI / 2;
  group.add(pull);

  // Speed stripes on both sides
  const stripe = new THREE.Shape();
  stripe.moveTo(-0.52, 0.86);
  stripe.lineTo(-0.3, 0.86);
  stripe.lineTo(0.38, 0.42);
  stripe.lineTo(0.1, 0.42);
  stripe.closePath();
  const stripeGeo = extrude(stripe, 0.05, 0);
  [0.5, -0.5].forEach((z) => {
    const m = new THREE.Mesh(stripeGeo, accentMat);
    m.position.z = z;
    group.add(m);
  });

  // Laces across the instep
  const laceGeo = new THREE.CapsuleGeometry(0.034, 0.5, 4, 12);
  const lacePts = [
    [-0.3, 0.955],
    [-0.08, 0.895],
    [0.14, 0.835],
    [0.36, 0.775],
  ];
  lacePts.forEach(([x, y], i) => {
    const lace = new THREE.Mesh(laceGeo, laceMat);
    lace.rotation.x = Math.PI / 2;
    lace.rotation.z = -0.52;
    lace.position.set(x, y, 0);
    lace.scale.set(1, 1 - i * 0.03, 1);
    group.add(lace);
  });

  // Heel outsole tread blocks
  const treadMat = std('#111216', { roughness: 0.9 });
  [-0.9, -0.45, 0.0, 0.45, 0.88].forEach((x) => {
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.07, 0.98), treadMat);
    b.position.set(x, -0.045, 0);
    group.add(b);
  });

  return {
    group,
    materials: [soleMat, upperMat, accentMat, toeMat],
    initial: -0.62,
  };
}

/* --------------------------------------------------------------------------
   2. PULSE PRO — live smartwatch face drawn to a CanvasTexture
   -------------------------------------------------------------------------- */
export function createWatchFace() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;

  const heart = (x, y, s) => {
    ctx.beginPath();
    ctx.moveTo(x, y + s * 0.3);
    ctx.bezierCurveTo(x, y, x - s * 0.5, y, x - s * 0.5, y + s * 0.32);
    ctx.bezierCurveTo(x - s * 0.5, y + s * 0.62, x, y + s * 0.8, x, y + s);
    ctx.bezierCurveTo(x, y + s * 0.8, x + s * 0.5, y + s * 0.62, x + s * 0.5, y + s * 0.32);
    ctx.bezierCurveTo(x + s * 0.5, y, x, y, x, y + s * 0.3);
    ctx.fill();
  };

  const draw = (accent = '#c8ff2e', t = 0) => {
    // Backdrop
    const g = ctx.createRadialGradient(256, 210, 20, 256, 256, 330);
    g.addColorStop(0, '#1a1d24');
    g.addColorStop(0.6, '#0b0c10');
    g.addColorStop(1, '#040507');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 512);

    const accentC = accent;
    // Soft accent glow behind the dial
    const glow = ctx.createRadialGradient(256, 272, 10, 256, 272, 190);
    glow.addColorStop(0, hexA(accentC, 0.22));
    glow.addColorStop(1, hexA(accentC, 0));
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 512, 512);

    // Tick marks
    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * Math.PI * 2 - Math.PI / 2;
      const major = i % 5 === 0;
      const r1 = major ? 222 : 232;
      const r2 = 244;
      ctx.strokeStyle = major ? 'rgba(255,255,255,.5)' : 'rgba(255,255,255,.2)';
      ctx.lineWidth = major ? 5 : 2.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(256 + Math.cos(a) * r1, 256 + Math.sin(a) * r1);
      ctx.lineTo(256 + Math.cos(a) * r2, 256 + Math.sin(a) * r2);
      ctx.stroke();
    }

    // Activity ring (track + progress)
    const start = Math.PI * 0.75;
    const sweep = Math.PI * 1.5;
    ctx.lineCap = 'round';
    ctx.lineWidth = 30;
    ctx.strokeStyle = 'rgba(255,255,255,.09)';
    ctx.beginPath();
    ctx.arc(256, 256, 178, start, start + sweep);
    ctx.stroke();

    const frac = 0.62 + 0.06 * Math.sin(t * 2.4);
    const grad = ctx.createLinearGradient(60, 400, 450, 120);
    grad.addColorStop(0, accentC);
    grad.addColorStop(1, '#ffffff');
    ctx.strokeStyle = grad;
    ctx.beginPath();
    ctx.arc(256, 256, 178, start, start + sweep * frac);
    ctx.stroke();

    // Cap dot at the end of progress
    const ea = start + sweep * frac;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(256 + Math.cos(ea) * 178, 256 + Math.sin(ea) * 178, 9, 0, Math.PI * 2);
    ctx.fill();

    // Brand line
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = 'rgba(255,255,255,.55)';
    ctx.font = '600 26px "Space Grotesk", "Segoe UI", Arial, sans-serif';
    if ('letterSpacing' in ctx) ctx.letterSpacing = '7px';
    ctx.fillText('PULSE PRO', 262, 158);
    if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';

    // Time
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 122px "Space Grotesk", "Segoe UI", Arial, sans-serif';
    ctx.fillText('10:09', 256, 272);

    // Heart rate
    ctx.fillStyle = '#ff5a5f';
    heart(190, 338, 26);
    ctx.textAlign = 'left';
    ctx.fillStyle = accentC;
    ctx.font = '700 36px "Space Grotesk", "Segoe UI", Arial, sans-serif';
    ctx.fillText('72', 222, 360);
    ctx.fillStyle = 'rgba(255,255,255,.6)';
    ctx.font = '600 24px "Space Grotesk", "Segoe UI", Arial, sans-serif';
    ctx.fillText('BPM', 280, 364);

    // Steps
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(255,255,255,.5)';
    ctx.font = '500 26px "Space Grotesk", "Segoe UI", Arial, sans-serif';
    ctx.fillText('8,420 steps', 256, 404);

    tex.needsUpdate = true;
  };

  return { tex, draw, canvas };
}

function hexA(hex, a) {
  const h = String(hex).replace('#', '');
  const n = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  const r = parseInt(n.slice(0, 2), 16) || 0;
  const g = parseInt(n.slice(2, 4), 16) || 0;
  const b = parseInt(n.slice(4, 6), 16) || 0;
  return `rgba(${r},${g},${b},${a})`;
}

export function createWatch(face) {
  const group = new THREE.Group();

  const caseMat = slot(std('#25272c', { metalness: 0.85, roughness: 0.3 }), 'case');
  const bezelMat = slot(std('#14151a', { metalness: 0.9, roughness: 0.26 }), 'bezel');
  const bandMat = slot(std('#c8ff2e', { roughness: 0.7, metalness: 0.05 }), 'band');

  // Case
  const caseMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.26, 56), caseMat);
  caseMesh.rotation.x = Math.PI / 2;
  group.add(caseMesh);

  // Back plate
  const back = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.5, 0.06, 48), bezelMat);
  back.rotation.x = Math.PI / 2;
  back.position.z = -0.15;
  group.add(back);

  // Bezel ring
  const bezel = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.065, 18, 72), bezelMat);
  bezel.position.z = 0.125;
  group.add(bezel);

  // Screen
  const screenMat = new THREE.MeshBasicMaterial({ map: face.tex, toneMapped: false });
  const screen = new THREE.Mesh(new THREE.CircleGeometry(0.545, 64), screenMat);
  screen.position.z = 0.138;
  group.add(screen);

  // Crown + side button
  const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.16, 20), bezelMat);
  crown.rotation.z = Math.PI / 2;
  crown.position.set(0.67, 0.17, 0);
  group.add(crown);
  const crownCap = new THREE.Mesh(new THREE.CylinderGeometry(0.076, 0.076, 0.03, 20), slot(std('#c8ff2e', { metalness: 0.4, roughness: 0.35 }), 'band'));
  crownCap.rotation.z = Math.PI / 2;
  crownCap.position.set(0.755, 0.17, 0);
  group.add(crownCap);

  const btn = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.26, 0.14), bezelMat);
  btn.position.set(0.63, -0.2, 0);
  group.add(btn);

  // Lugs
  [1, -1].forEach((s) => {
    const lug = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.16, 0.26), caseMat);
    lug.position.set(0, s * 0.6, -0.02);
    group.add(lug);
  });

  // Curved strap tubes
  const strap = (dir) => {
    const pts = [
      new THREE.Vector3(0, 0.6 * dir, -0.02),
      new THREE.Vector3(0, 0.86 * dir, -0.14),
      new THREE.Vector3(0, 1.04 * dir, -0.48),
      new THREE.Vector3(0, 0.96 * dir, -0.9),
      new THREE.Vector3(0, 0.62 * dir, -1.1),
    ];
    const curve = new THREE.CatmullRomCurve3(pts);
    const tube = new THREE.TubeGeometry(curve, 36, 0.072, 14, false);
    const m = new THREE.Mesh(tube, bandMat);
    m.scale.x = 2.15;
    return m;
  };
  group.add(strap(1), strap(-1));

  // Strap keepers
  [0.86, -0.86].forEach((y) => {
    const k = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.028, 10, 28), caseMat);
    k.rotation.y = Math.PI / 2;
    k.scale.set(1, 1, 1);
    k.position.set(0, y, y > 0 ? -0.38 : -0.38);
    group.add(k);
  });

  return {
    group,
    materials: [caseMat, bezelMat, bandMat],
    initial: -0.38,
  };
}

/* --------------------------------------------------------------------------
   3. SONIC ANC — over-ear headphones from torus arcs + lathed cups
   -------------------------------------------------------------------------- */
export function createHeadphones() {
  const group = new THREE.Group();

  const shellMat = slot(std('#1d1f24', { roughness: 0.42, metalness: 0.35 }), 'shell');
  const accentMat = slot(std('#c8ff2e', { roughness: 0.38, metalness: 0.3, emissiveIntensity: 0.55 }), 'accent', true);
  const cushionMat = slot(std('#2a2c31', { roughness: 0.9, metalness: 0.02 }), 'cushion');
  const plateMat = slot(std('#26282d', { roughness: 0.35, metalness: 0.55 }), 'plate');

  // Headband arc (math: arc from +X through +Y to -X)
  const band = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.088, 20, 88, Math.PI), shellMat);
  band.position.y = 0.16;
  group.add(band);

  // Accent inlays on both faces of the arc
  [0.084, -0.084].forEach((z) => {
    const inlay = new THREE.Mesh(new THREE.TorusGeometry(0.992, 0.032, 10, 60, Math.PI * 0.5), accentMat);
    inlay.rotation.z = Math.PI * 0.25;
    inlay.position.set(0, 0.16, z);
    group.add(inlay);
  });

  // Cushioned underside of the band
  const pad = new THREE.Mesh(new THREE.TorusGeometry(0.895, 0.075, 14, 48, Math.PI * 0.62), cushionMat);
  pad.rotation.z = Math.PI * 0.19;
  pad.position.y = 0.16;
  group.add(pad);

  // Yokes + ear cups
  [-1, 1].forEach((s) => {
    const yoke = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.44, 0.26), plateMat);
    yoke.position.set(s * 1.0, -0.02, 0);
    group.add(yoke);

    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.24, 20), accentMat);
    stem.rotation.z = Math.PI / 2;
    stem.position.set(s * 1.08, -0.16, 0);
    group.add(stem);

    const cup = new THREE.Group();
    cup.position.set(s * 1.1, -0.46, 0);

    const shell = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.44, 0.3, 48), shellMat);
    shell.rotation.z = Math.PI / 2;
    shell.scale.set(1, 1, 1.1); // slightly oval
    cup.add(shell);

    const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.33, 0.06, 40), plateMat);
    plate.rotation.z = Math.PI / 2;
    plate.position.x = s * 0.165;
    cup.add(plate);

    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.036, 12, 48), accentMat);
    ring.rotation.y = Math.PI / 2;
    ring.position.x = s * 0.195;
    cup.add(ring);

    const led = new THREE.Mesh(new THREE.SphereGeometry(0.05, 16, 12), accentMat);
    led.position.x = s * 0.2;
    cup.add(led);

    // Ear cushion (torus ring facing inward)
    const cushion = new THREE.Mesh(new THREE.TorusGeometry(0.345, 0.135, 16, 48), cushionMat);
    cushion.rotation.y = Math.PI / 2;
    cushion.position.x = -s * 0.2;
    cushion.scale.set(1, 1, 1.06);
    cup.add(cushion);

    group.add(cup);
  });

  return {
    group,
    materials: [shellMat, accentMat, cushionMat, plateMat],
    initial: -0.5,
  };
}
