/* ==========================================================================
   KINETIQ — Three.js 3D product stage
   Turntable with drag-to-spin inertia, three procedural products,
   colourway recolouring and smooth lighting moods.
   ========================================================================== */
import * as THREE from 'three';
import {
  createSneaker,
  createWatch,
  createWatchFace,
  createHeadphones,
  applyHex,
} from './models.js';

const LIGHTS = {
  studio: {
    key: ['#ffffff', 2.5],
    fill: ['#dbe8ff', 85],
    rim: ['#c8ff2e', 135],
    hemi: ['#ffffff', '#2c2e36', 0.55],
    accent: '#c8ff2e',
    exposure: 1.08,
  },
  neon: {
    key: ['#c8ff2e', 2.0],
    fill: ['#6a5cff', 135],
    rim: ['#ff3df2', 150],
    hemi: ['#8f80ff', '#160f2e', 0.5],
    accent: '#ff5cf4',
    exposure: 1.04,
  },
  sunset: {
    key: ['#ffc27a', 2.6],
    fill: ['#ff6a3d', 120],
    rim: ['#ffe1b0', 95],
    hemi: ['#ffd9b8', '#3a1f1a', 0.55],
    accent: '#ffb067',
    exposure: 1.1,
  },
};

const MODEL_SPECS = {
  sneaker: { y: 0.16, scale: 1.3, initial: -0.62 },
  watch: { y: 1.06, scale: 0.98, initial: -0.38 },
  headphones: { y: 0.92, scale: 0.95, initial: -0.5 },
};

const damp = (cur, goal, lambda, dt) => cur + (goal - cur) * (1 - Math.exp(-lambda * dt));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export function initShopScene({
  canvas,
  host,
  reduceMotion = false,
  model = 'sneaker',
  hex = {},
  light = 'studio',
}) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
  camera.position.set(0, 1.15, 7.15);

  /* ---------------- Lights ---------------- */
  const hemi = new THREE.HemisphereLight('#ffffff', '#2c2e36', 0.55);
  scene.add(hemi);

  const key = new THREE.DirectionalLight('#ffffff', 2.5);
  key.position.set(4, 6, 5);
  scene.add(key);

  const fill = new THREE.PointLight('#dbe8ff', 85, 0, 2);
  fill.position.set(-5, 1.6, 4);
  scene.add(fill);

  const rim = new THREE.PointLight('#c8ff2e', 135, 0, 2);
  rim.position.set(-2.6, 3.4, -4.6);
  scene.add(rim);

  const target = {
    keyColor: new THREE.Color('#ffffff'),
    fillColor: new THREE.Color('#dbe8ff'),
    rimColor: new THREE.Color('#c8ff2e'),
    skyColor: new THREE.Color('#ffffff'),
    groundColor: new THREE.Color('#2c2e36'),
    accent: new THREE.Color('#c8ff2e'),
    keyI: 2.5,
    fillI: 85,
    rimI: 135,
    hemiI: 0.55,
    exposure: 1.08,
  };
  let lightId = light;

  /* ---------------- Stage ---------------- */
  const accentColor = new THREE.Color('#c8ff2e');
  const ringMat = new THREE.MeshBasicMaterial({ color: accentColor.clone(), toneMapped: false });
  const ringMat2 = new THREE.MeshBasicMaterial({
    color: accentColor.clone(),
    transparent: true,
    opacity: 0.45,
    toneMapped: false,
  });

  // Floor
  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(4.2, 64),
    new THREE.MeshStandardMaterial({ color: 0x0b0c0f, roughness: 0.5, metalness: 0.55 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.35;
  scene.add(floor);

  // Podium
  const podium = new THREE.Mesh(
    new THREE.CylinderGeometry(1.5, 1.62, 0.34, 72),
    new THREE.MeshStandardMaterial({ color: 0x16171c, roughness: 0.32, metalness: 0.72 })
  );
  podium.position.y = -0.17;
  scene.add(podium);

  const podiumTop = new THREE.Mesh(
    new THREE.CylinderGeometry(1.42, 1.42, 0.02, 72),
    new THREE.MeshStandardMaterial({ color: 0x1e2027, roughness: 0.22, metalness: 0.8 })
  );
  podiumTop.position.y = 0.004;
  scene.add(podiumTop);

  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.02, 10, 120), ringMat);
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.012;
  scene.add(ring);

  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.64, 0.014, 10, 120), ringMat2);
  ring2.rotation.x = Math.PI / 2;
  ring2.position.y = -0.34;
  scene.add(ring2);

  // Soft contact shadow on the podium top
  const shadowCanvas = document.createElement('canvas');
  shadowCanvas.width = 256;
  shadowCanvas.height = 256;
  const sctx = shadowCanvas.getContext('2d');
  const sg = sctx.createRadialGradient(128, 128, 8, 128, 128, 126);
  sg.addColorStop(0, 'rgba(0,0,0,0.85)');
  sg.addColorStop(0.55, 'rgba(0,0,0,0.4)');
  sg.addColorStop(1, 'rgba(0,0,0,0)');
  sctx.fillStyle = sg;
  sctx.fillRect(0, 0, 256, 256);
  const shadowTex = new THREE.CanvasTexture(shadowCanvas);
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(3.2, 2.4),
    new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0.8 })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.02;
  scene.add(shadow);

  // Floating dust motes
  const COUNT = 130;
  const pPos = new Float32Array(COUNT * 3);
  for (let i = 0; i < COUNT; i++) {
    pPos[i * 3] = (Math.random() - 0.5) * 7.2;
    pPos[i * 3 + 1] = Math.random() * 3.2 - 0.2;
    pPos[i * 3 + 2] = (Math.random() - 0.5) * 4.6;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  const pMat = new THREE.PointsMaterial({
    color: accentColor.clone(),
    size: 0.05,
    transparent: true,
    opacity: 0.7,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true,
  });
  const motes = new THREE.Points(pGeo, pMat);
  scene.add(motes);

  /* ---------------- Products ---------------- */
  const rotor = new THREE.Group();
  rotor.position.y = -0.02;
  scene.add(rotor);

  const face = createWatchFace();
  const built = {};
  let current = null;
  let currentType = '';
  let faceHex = '#c8ff2e';

  function buildModel(type) {
    if (built[type]) return built[type];
    const spec = MODEL_SPECS[type] || MODEL_SPECS.sneaker;
    let m;
    if (type === 'watch') {
      face.draw(faceHex, 0);
      m = createWatch(face);
    } else if (type === 'headphones') {
      m = createHeadphones();
    } else {
      m = createSneaker();
    }
    const wrap = new THREE.Group();
    wrap.add(m.group);
    wrap.position.y = spec.y;
    wrap.scale.setScalar(spec.scale);
    wrap.visible = false;
    rotor.add(wrap);
    built[type] = { ...m, wrap, spec };
    return built[type];
  }

  /* ---------------- State ---------------- */
  let time = 0;
  let rotY = 0;
  let rotVel = 0;
  let auto = !reduceMotion;
  let visible = true;
  let disposed = false;
  let swap = 1;
  let dragging = false;
  let lastX = 0;
  let lastMoveT = 0;
  let moved = 0;
  let lastInteract = 0;
  let faceClock = 0;
  let raf = 0;
  let last = performance.now();
  const cam = { x: 0, y: 1.15, px: 0, py: 0 };

  function setModel(type, hexMap) {
    if (!MODEL_SPECS[type]) type = 'sneaker';
    const m = buildModel(type);
    if (current && current !== m) current.wrap.visible = false;
    current = m;
    currentType = type;
    m.wrap.visible = true;
    if (type === 'watch' && hexMap && hexMap.screen) faceHex = hexMap.screen;
    if (hexMap) applyHex(m, hexMap);
    rotY = m.spec.initial;
    rotVel = 0;
    rotor.rotation.y = rotY;
    swap = reduceMotion ? 1 : 0.001;
    applySwap();
  }

  function setVariant(hexMap = {}) {
    if (!current) return;
    if (currentType === 'watch' && hexMap.screen) faceHex = hexMap.screen;
    applyHex(current, hexMap);
    if (currentType === 'watch') {
      face.draw(faceHex, time);
      faceClock = 0;
    }
  }

  function applySwap() {
    if (!current) return;
    const s = swap;
    current.wrap.scale.setScalar(current.spec.scale * (0.74 + 0.26 * s));
    current.wrap.rotation.y = (1 - s) * -0.7;
  }

  function syncLight(snap = false) {
    const p = LIGHTS[lightId] || LIGHTS.studio;
    target.keyColor.set(p.key[0]);
    target.fillColor.set(p.fill[0]);
    target.rimColor.set(p.rim[0]);
    target.skyColor.set(p.hemi[0]);
    target.groundColor.set(p.hemi[1]);
    target.accent.set(p.accent);
    target.keyI = p.key[1];
    target.fillI = p.fill[1];
    target.rimI = p.rim[1];
    target.hemiI = p.hemi[2];
    target.exposure = p.exposure;
    host.style.setProperty('--stage-accent', p.accent);
    if (snap) {
      key.color.copy(target.keyColor);
      key.intensity = target.keyI;
      fill.color.copy(target.fillColor);
      fill.intensity = target.fillI;
      rim.color.copy(target.rimColor);
      rim.intensity = target.rimI;
      hemi.color.copy(target.skyColor);
      hemi.groundColor.copy(target.groundColor);
      hemi.intensity = target.hemiI;
      accentColor.copy(target.accent);
      ringMat.color.copy(accentColor);
      ringMat2.color.copy(accentColor);
      pMat.color.copy(accentColor);
      renderer.toneMappingExposure = target.exposure;
    }
  }

  function setLight(id) {
    if (!LIGHTS[id]) return;
    lightId = id;
    syncLight(false);
  }

  function setAutoRotate(v) {
    auto = Boolean(v);
    lastInteract = time;
  }

  function resetView() {
    if (!current) return;
    rotY = current.spec.initial;
    rotVel = 0;
    swap = reduceMotion ? 1 : 0.001;
    applySwap();
  }

  /* ---------------- Sizing ---------------- */
  function resize() {
    const w = host.clientWidth;
    const h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    const aspect = w / h;
    camera.aspect = aspect;
    camera.position.z = aspect < 0.92 ? 8.3 : 7.15;
    camera.updateProjectionMatrix();
  }

  /* ---------------- Input ---------------- */
  function onDown(e) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    dragging = true;
    moved = 0;
    lastX = e.clientX;
    lastMoveT = performance.now();
    rotVel = 0;
    lastInteract = time;
    host.classList.add('is-dragging');
    try {
      canvas.setPointerCapture(e.pointerId);
    } catch (_) {}
  }

  function onMove(e) {
    if (!dragging) return;
    const now = performance.now();
    const dx = e.clientX - lastX;
    lastX = e.clientX;
    moved += Math.abs(dx);
    const deltaT = Math.max(0.008, (now - lastMoveT) / 1000);
    lastMoveT = now;
    const dRot = dx * 0.0085;
    rotY += dRot;
    rotVel = clamp(dRot / deltaT, -9, 9);
    lastInteract = time;
  }

  function release(e) {
    if (!dragging) return;
    dragging = false;
    lastInteract = time;
    host.classList.remove('is-dragging');
    if (e && e.pointerId != null) {
      try {
        canvas.releasePointerCapture(e.pointerId);
      } catch (_) {}
    }
  }

  function onHover(e) {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    cam.px = (e.clientX / window.innerWidth - 0.5) * 2;
    cam.py = (e.clientY / window.innerHeight - 0.5) * 2;
  }

  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerup', release);
  canvas.addEventListener('pointercancel', release);
  canvas.addEventListener('lostpointercapture', release);
  window.addEventListener('pointermove', onHover, { passive: true });

  /* ---------------- Observers ---------------- */
  const ro = new ResizeObserver(resize);
  ro.observe(host);

  const io = new IntersectionObserver(
    (entries) => {
      visible = entries[0].isIntersecting;
      if (visible) last = performance.now();
    },
    { threshold: 0.01 }
  );
  io.observe(host);

  /* ---------------- Loop ---------------- */
  function frame(now) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    if (disposed || !visible) return;
    time += dt;

    // Swap-in easing
    if (swap < 1) {
      swap = Math.min(1, swap + dt * 4.6);
      applySwap();
    }

    // Turntable
    if (!dragging) {
      rotY += rotVel * dt;
      rotVel *= Math.exp(-dt * 3.1);
      if (Math.abs(rotVel) < 0.002) rotVel = 0;
      if (auto && !reduceMotion && time - lastInteract > 1.1) rotY += dt * 0.42;
    }
    rotor.rotation.y = rotY;

    // Idle float + breathing
    if (reduceMotion) {
      rotor.position.y = -0.02;
      rotor.rotation.z = 0;
    } else {
      rotor.position.y = -0.02 + Math.sin(time * 1.15) * 0.035;
      rotor.rotation.z = Math.sin(time * 0.7) * 0.014;
    }

    // Watch face (throttled redraw)
    if (currentType === 'watch') {
      faceClock += dt;
      if (faceClock > 0.14) {
        faceClock = 0;
        face.draw(faceHex, time);
      }
    }

    // Lights
    const k = 1 - Math.exp(-dt * 4.2);
    key.color.lerp(target.keyColor, k);
    key.intensity = damp(key.intensity, target.keyI, 4.2, dt);
    fill.color.lerp(target.fillColor, k);
    fill.intensity = damp(fill.intensity, target.fillI, 4.2, dt);
    rim.color.lerp(target.rimColor, k);
    rim.intensity = damp(rim.intensity, target.rimI, 4.2, dt);
    hemi.color.lerp(target.skyColor, k);
    hemi.groundColor.lerp(target.groundColor, k);
    hemi.intensity = damp(hemi.intensity, target.hemiI, 4.2, dt);
    accentColor.lerp(target.accent, k);
    ringMat.color.copy(accentColor);
    ringMat2.color.copy(accentColor);
    pMat.color.copy(accentColor);
    renderer.toneMappingExposure = damp(renderer.toneMappingExposure, target.exposure, 4.2, dt);

    // Ambient motion
    if (!reduceMotion) {
      motes.rotation.y = time * 0.035;
      motes.position.y = Math.sin(time * 0.45) * 0.12;
      ring.rotation.z = time * 0.05;
    }

    // Camera drift
    cam.x = damp(cam.x, cam.px * 0.55, 2.6, dt);
    cam.y = damp(cam.y, 1.15 - cam.py * 0.28, 2.6, dt);
    camera.position.x = cam.x;
    camera.position.y = cam.y;
    camera.lookAt(0, 0.95, 0);

    renderer.render(scene, camera);
  }

  /* ---------------- Boot ---------------- */
  syncLight(true);
  resize();
  setModel(model, hex);
  renderer.render(scene, camera);
  raf = requestAnimationFrame(frame);

  function dispose() {
    disposed = true;
    cancelAnimationFrame(raf);
    ro.disconnect();
    io.disconnect();
    canvas.removeEventListener('pointerdown', onDown);
    canvas.removeEventListener('pointermove', onMove);
    canvas.removeEventListener('pointerup', release);
    canvas.removeEventListener('pointercancel', release);
    canvas.removeEventListener('lostpointercapture', release);
    window.removeEventListener('pointermove', onHover);
    scene.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) {
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        mats.forEach((m) => {
          if (m.map) m.map.dispose();
          m.dispose();
        });
      }
    });
    shadowTex.dispose();
    face.tex.dispose();
    renderer.dispose();
  }

  return {
    setModel,
    setVariant,
    setLight,
    setAutoRotate,
    resetView,
    resize,
    dispose,
    getState: () => ({ model: currentType, light: lightId, auto }),
  };
}
