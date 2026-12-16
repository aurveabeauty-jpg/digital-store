/* ==========================================================================
   Lumière Atelier — Three.js hero: rose-gold oval mirror, floating crystals,
   tilted champagne rings, pearl swag and soft glowing particles.
   ========================================================================== */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export function initSalonScene({ canvas, host, reduceMotion = false }) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 60);
  camera.position.set(0, 0.05, 10);

  /* Environment for realistic metal / glass reflections */
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 1.05;
  pmrem.dispose();

  /* Lights */
  scene.add(new THREE.AmbientLight(0xffe6d8, 0.35));
  const key = new THREE.DirectionalLight(0xfff1e0, 2.1);
  key.position.set(4, 6, 6);
  scene.add(key);
  const roseLight = new THREE.PointLight(0xff9a86, 32, 16, 2);
  roseLight.position.set(-3.6, 1.9, 3.4);
  scene.add(roseLight);
  const goldLight = new THREE.PointLight(0xffd6a0, 22, 16, 2);
  goldLight.position.set(3.4, -1.8, 2.8);
  scene.add(goldLight);

  const stage = new THREE.Group();
  scene.add(stage);

  /* ---------------- Rose-gold oval mirror ---------------- */
  const mirrorGroup = new THREE.Group();
  mirrorGroup.position.set(0.28, 0.22, 0);
  const oval = new THREE.Group();
  oval.scale.set(0.84, 1.16, 1);

  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xf0cdbd, metalness: 1, roughness: 0.045, envMapIntensity: 1.75,
  });
  const mirror = new THREE.Mesh(new THREE.CircleGeometry(1.24, 72), glassMat);
  mirror.position.z = 0.01;
  oval.add(mirror);

  const frameMat = new THREE.MeshStandardMaterial({
    color: 0xdc9d86, metalness: 1, roughness: 0.16, envMapIntensity: 1.5,
  });
  const frame = new THREE.Mesh(new THREE.TorusGeometry(1.29, 0.078, 28, 140), frameMat);
  oval.add(frame);

  const outerRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.44, 0.018, 12, 140),
    new THREE.MeshStandardMaterial({ color: 0xf3d8ba, metalness: 1, roughness: 0.22, envMapIntensity: 1.6 })
  );
  oval.add(outerRing);

  /* Orbit dots around the frame (little "vanity bulbs") */
  const bulbMat = new THREE.MeshStandardMaterial({ color: 0xfff2e2, roughness: 0.35, metalness: 0.1, emissive: 0xffd9c2, emissiveIntensity: 0.55 });
  const bulbGeo = new THREE.SphereGeometry(0.05, 14, 10);
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2;
    const b = new THREE.Mesh(bulbGeo, bulbMat);
    b.position.set(Math.cos(a) * 1.6, Math.sin(a) * 1.6, -0.06);
    oval.add(b);
  }
  mirrorGroup.add(oval);
  mirrorGroup.rotation.set(-0.04, -0.16, 0.02);

  /* Delicate back support ring that gives the mirror thickness */
  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(1.25, 0.035, 18, 120),
    new THREE.MeshStandardMaterial({ color: 0x8f5a4c, metalness: 1, roughness: 0.35 })
  );
  rim.position.z = -0.03;
  oval.add(rim);
  stage.add(mirrorGroup);

  /* ---------------- Floating crystals ---------------- */
  const crystalMat = new THREE.MeshPhysicalMaterial({
    color: 0xffe6da, metalness: 0, roughness: 0.04, transmission: 0.94, thickness: 0.7,
    ior: 1.52, attenuationColor: new THREE.Color(0xe3a493), attenuationDistance: 2.2,
    clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 1.35, specularIntensity: 1,
  });
  const crystalGoldMat = new THREE.MeshPhysicalMaterial({
    color: 0xf6dcb8, metalness: 0.35, roughness: 0.08, transmission: 0.62, thickness: 0.5,
    ior: 1.5, attenuationColor: new THREE.Color(0xe9c79d), attenuationDistance: 2.6,
    clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.5,
  });
  const crystalGeo = new THREE.OctahedronGeometry(0.36, 0);
  const crystalDefs = [
    { p: [1.98, 1.22, 0.85], s: 1.0, m: crystalMat, sp: [0.22, 0.34, 0.1] },
    { p: [-1.82, 0.72, 0.6], s: 0.64, m: crystalGoldMat, sp: [-0.3, 0.26, 0.16] },
    { p: [-1.5, -1.18, 1.1], s: 0.52, m: crystalMat, sp: [0.26, -0.32, 0.2] },
    { p: [1.76, -1.02, 0.72], s: 0.74, m: crystalMat, sp: [-0.2, -0.28, -0.12] },
    { p: [0.52, 1.76, -0.25], s: 0.44, m: crystalGoldMat, sp: [0.34, 0.2, 0.1] },
    { p: [-0.5, -1.72, 0.5], s: 0.34, m: crystalGoldMat, sp: [-0.28, 0.22, 0.2] },
  ];
  const crystals = crystalDefs.map((d, i) => {
    const mesh = new THREE.Mesh(crystalGeo, d.m);
    mesh.position.set(...d.p);
    mesh.scale.setScalar(d.s);
    mesh.userData = { baseY: d.p[1], sp: d.sp, phase: i * 1.37 };
    stage.add(mesh);
    return mesh;
  });

  /* ---------------- Tilted champagne rings ---------------- */
  const ringMat1 = new THREE.MeshStandardMaterial({ color: 0xf0c8a8, metalness: 1, roughness: 0.18, envMapIntensity: 1.5 });
  const ringMat2 = new THREE.MeshStandardMaterial({ color: 0xe3b1a0, metalness: 1, roughness: 0.24, envMapIntensity: 1.4, transparent: true, opacity: 0.75 });
  const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.12, 0.024, 14, 180), ringMat1);
  ring1.rotation.set(1.18, 0.32, 0.22);
  ring1.position.set(-0.05, 0.05, -0.35);
  stage.add(ring1);
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.52, 0.014, 12, 180), ringMat2);
  ring2.rotation.set(1.32, -0.45, -0.34);
  ring2.position.set(0.05, -0.05, -0.7);
  stage.add(ring2);

  /* ---------------- Pearl swag ---------------- */
  const swagCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-2.5, 1.28, -0.2),
    new THREE.Vector3(-1.55, 1.9, 0.15),
    new THREE.Vector3(-0.35, 1.52, 0.35),
    new THREE.Vector3(0.85, 1.82, 0.2),
    new THREE.Vector3(1.95, 1.42, -0.1),
    new THREE.Vector3(2.72, 0.7, -0.3),
  ]);
  const pearlMat = new THREE.MeshStandardMaterial({ color: 0xfbece0, metalness: 0.45, roughness: 0.16, envMapIntensity: 1.7 });
  const pearlGeo = new THREE.SphereGeometry(1, 18, 14);
  const pearls = new THREE.Group();
  const PEARLS = 38;
  for (let i = 0; i < PEARLS; i++) {
    const t = i / (PEARLS - 1);
    const pt = swagCurve.getPoint(t);
    const r = 0.05 + Math.sin(t * Math.PI) * 0.028;
    const p = new THREE.Mesh(pearlGeo, i % 9 === 4 ? crystalGoldMat : pearlMat);
    p.position.copy(pt);
    p.scale.setScalar(r);
    pearls.add(p);
    if (i % 9 === 4) {
      const drop = new THREE.Mesh(new THREE.OctahedronGeometry(r * 2.1, 0), crystalGoldMat);
      drop.position.copy(pt).add(new THREE.Vector3(0, -r * 3.1, 0));
      pearls.add(drop);
    }
  }
  stage.add(pearls);

  /* ---------------- Glowing particles ---------------- */
  const dotCanvas = document.createElement('canvas');
  dotCanvas.width = dotCanvas.height = 64;
  const dctx = dotCanvas.getContext('2d');
  const grad = dctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255,244,232,1)');
  grad.addColorStop(0.3, 'rgba(255,214,190,0.85)');
  grad.addColorStop(1, 'rgba(255,190,160,0)');
  dctx.fillStyle = grad;
  dctx.fillRect(0, 0, 64, 64);
  const dotTex = new THREE.CanvasTexture(dotCanvas);
  dotTex.colorSpace = THREE.SRGBColorSpace;

  const P_COUNT = 230;
  const pPos = new Float32Array(P_COUNT * 3);
  const pSeed = new Float32Array(P_COUNT);
  for (let i = 0; i < P_COUNT; i++) {
    pPos[i * 3] = (Math.random() - 0.5) * 9.5;
    pPos[i * 3 + 1] = (Math.random() - 0.5) * 7.6;
    pPos[i * 3 + 2] = (Math.random() - 0.5) * 5 - 0.4;
    pSeed[i] = Math.random() * Math.PI * 2;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  const pMat = new THREE.PointsMaterial({
    size: 0.1, map: dotTex, transparent: true, opacity: 0.85, depthWrite: false,
    blending: THREE.AdditiveBlending, color: 0xffd9c4, sizeAttenuation: true,
  });
  const dust = new THREE.Points(pGeo, pMat);
  scene.add(dust);

  /* ---------------- Interaction state ---------------- */
  const state = {
    px: 0, py: 0, smx: 0, smy: 0,
    dragOffset: 0, dragVel: 0, dragging: false, lastX: 0, lastY: 0,
    scroll: 0, running: true, visible: true, disposed: false,
  };

  function onPointerMove(e) {
    const r = host.getBoundingClientRect();
    const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
    const ny = ((e.clientY - r.top) / r.height) * 2 - 1;
    state.px = Math.max(-1, Math.min(1, nx));
    state.py = Math.max(-1, Math.min(1, ny));
  }
  window.addEventListener('pointermove', onPointerMove, { passive: true });

  function onDown(e) {
    if (e.button !== undefined && e.button !== 0) return;
    state.dragging = true;
    state.lastX = e.clientX;
    state.lastY = e.clientY;
    state.dragVel = 0;
    canvas.setPointerCapture?.(e.pointerId);
  }
  function onMove(e) {
    if (!state.dragging) return;
    const dx = e.clientX - state.lastX;
    const dy = e.clientY - state.lastY;
    state.lastX = e.clientX;
    state.lastY = e.clientY;
    state.dragOffset += dx * 0.006;
    state.dragVel = dx * 0.006;
    state.py = Math.max(-1, Math.min(1, state.py + dy * 0.004));
  }
  function onUp(e) {
    if (!state.dragging) return;
    state.dragging = false;
    canvas.releasePointerCapture?.(e.pointerId);
  }
  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerup', onUp);
  canvas.addEventListener('pointercancel', onUp);

  function readScroll() {
    const rect = host.getBoundingClientRect();
    const total = window.innerHeight + rect.height;
    const p = (window.innerHeight - rect.top) / total;
    state.scroll = Math.max(0, Math.min(1, p));
  }
  window.addEventListener('scroll', readScroll, { passive: true });
  readScroll();

  /* ---------------- Sizing ---------------- */
  function resize() {
    const w = host.clientWidth || 1;
    const h = host.clientHeight || 1;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    const aspect = w / h;
    camera.aspect = aspect;
    camera.fov = aspect < 0.85 ? 38 : 34;
    camera.position.z = aspect < 0.7 ? 12.2 : aspect < 1.05 ? 10.6 : 9.7;
    camera.updateProjectionMatrix();
    if (reduceMotion) renderOnce();
  }
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  resize();

  /* ---------------- Pause when off-screen / tab hidden ---------------- */
  const io = new IntersectionObserver((entries) => {
    state.visible = entries[0].isIntersecting;
    if (state.visible && !reduceMotion) start();
  }, { threshold: 0.02 });
  io.observe(host);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && state.visible && !reduceMotion) start();
  });

  /* ---------------- Render loop ---------------- */
  const clock = new THREE.Clock();
  let raf = 0;
  let t = 0;

  function pose(dt) {
    /* smoothing */
    const k = 1 - Math.pow(0.001, dt);
    state.smx += (state.px - state.smx) * k * 0.9;
    state.smy += (state.py - state.smy) * k * 0.9;

    if (!state.dragging) {
      state.dragOffset += state.dragVel;
      state.dragVel *= Math.pow(0.03, dt);
    }
    t += dt;

    const scroll = state.scroll;
    stage.rotation.y = state.smx * 0.42 + state.dragOffset + Math.sin(t * 0.32) * 0.1;
    stage.rotation.x = -state.smy * 0.24 + scroll * 0.22;
    stage.position.y = Math.sin(t * 0.68) * 0.07 - scroll * 0.28;

    mirrorGroup.position.y = 0.22 + Math.sin(t * 0.9) * 0.06;
    mirrorGroup.rotation.z = Math.sin(t * 0.5) * 0.025;
    mirrorGroup.rotation.y = -0.16 + state.smx * 0.16;

    crystals.forEach((c) => {
      const u = c.userData;
      c.position.y = u.baseY + Math.sin(t * 0.85 + u.phase) * 0.16;
      c.rotation.x += u.sp[0] * dt;
      c.rotation.y += u.sp[1] * dt;
      c.rotation.z += u.sp[2] * dt;
    });

    ring1.rotation.z += dt * 0.1;
    ring2.rotation.z -= dt * 0.07;
    pearls.rotation.z = Math.sin(t * 0.45) * 0.03;
    pearls.position.y = Math.sin(t * 0.6 + 1) * 0.04;

    dust.rotation.y = t * 0.018;
    dust.position.y = Math.sin(t * 0.25) * 0.12 - scroll * 0.2;
    pMat.opacity = 0.74 + Math.sin(t * 1.3) * 0.1;
    pMat.size = 0.1 + Math.sin(t * 0.8) * 0.008;

    roseLight.intensity = 30 + Math.sin(t * 1.1) * 5;
    goldLight.intensity = 20 + Math.cos(t * 0.9) * 4;

    camera.position.x = state.smx * 0.45;
    camera.position.y = 0.05 - state.smy * 0.26 + scroll * 0.55;
    camera.lookAt(0.05, 0.05 - scroll * 0.1, 0);
  }

  function renderOnce() {
    pose(0.016);
    renderer.render(scene, camera);
  }

  function loop() {
    raf = 0;
    if (state.disposed || reduceMotion) return;
    if (!state.running) return;
    const dt = Math.min(clock.getDelta(), 0.05);
    if (document.hidden || !state.visible) { raf = requestAnimationFrame(loop); return; }
    pose(dt);
    renderer.render(scene, camera);
    raf = requestAnimationFrame(loop);
  }

  function start() {
    if (reduceMotion || state.disposed) return;
    if (state.running && !raf) { clock.getDelta(); raf = requestAnimationFrame(loop); }
  }

  if (reduceMotion) {
    renderOnce();
  } else {
    clock.start();
    raf = requestAnimationFrame(loop);
  }

  return {
    dispose() {
      state.disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', readScroll);
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointercancel', onUp);
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) {
          const mats = Array.isArray(o.material) ? o.material : [o.material];
          mats.forEach((m) => m.dispose());
        }
      });
      envTex.dispose();
      dotTex.dispose();
      renderer.dispose();
    },
  };
}
