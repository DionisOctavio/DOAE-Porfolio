// Obra 3D del héroe (Three.js): una grúa torre levanta el edificio de la trayectoria planta a planta,
// de los cimientos a hoy. La última planta («next») queda suspendida del gancho: la obra sigue.
// Se carga con import() desde index.js. Colores: tokens de palette.css leídos con getComputedStyle.
// Los rótulos son la <ol> de la plantilla, colocada encima del canvas proyectando cada planta.
import {
  Scene,
  OrthographicCamera,
  WebGLRenderer,
  Group,
  Mesh,
  BoxGeometry,
  EdgesGeometry,
  LineSegments,
  Line,
  BufferGeometry,
  Float32BufferAttribute,
  LineBasicMaterial,
  LineDashedMaterial,
  MeshLambertMaterial,
  AmbientLight,
  DirectionalLight,
  Color,
  Vector3,
} from 'three';
import { reduceMotion, isCalm, ease } from '../../shared/dom.js';

// ── Medidas (unidades de escena) ──
const W = 3.2; // huella de cada planta (ancho = fondo)
const FH = 0.85; // altura de planta
const BASE_H = 0.45; // losa de cimentación
const HOVER = 0.9; // la planta siguiente queda a esta distancia sobre la cubierta
const SLING = 0.55; // eslingas: del gancho a la cara superior de la carga
const MAST = new Vector3(3.8, 0, -3.2); // pie de la grúa, detrás a la derecha
const JIB_Y = 8.4; // altura de la pluma
const JIB_L = 7.2; // largo de la pluma
const CJIB_L = 2.4; // largo de la contrapluma
const PICK = new Vector3(6.2, 0, 0.9); // zona de acopio, donde espera cada planta
const T = 3.4; // segundos por planta: despacio, para que dé tiempo a leer cada rótulo
const POUR = 1.2; // segundos del hormigonado de los cimientos

const lerp = (a, b, u) => a + (b - a) * u;
const clamp01 = (u) => Math.min(1, Math.max(0, u));
const seg = (u, a, b) => ease(clamp01((u - a) / (b - a)));
// Ángulo de giro y alcance de la pluma para llevar el gancho sobre un punto del suelo
const polar = (p) => {
  const dx = p.x - MAST.x;
  const dz = p.z - MAST.z;
  return { a: Math.atan2(-dz, dx), r: Math.hypot(dx, dz) };
};
const AT_SITE = polar(new Vector3(0, 0, 0));
const AT_PICK = polar(PICK);

// Segmentos de línea: [x1,y1,z1, x2,y2,z2, …] → geometría
const segments = (pts) => {
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(pts, 3));
  return g;
};

export function mountSite(site, FLOORS) {
  const stage = site.querySelector('.site-stage');
  const labels = [...site.querySelectorAll('.site-label')];
  const replay = site.querySelector('.site-replay');
  const N = FLOORS.length;
  const still = reduceMotion || isCalm();

  // Base de cada planta (y de su cara inferior) ya colocada
  const bottom = (k) => (k === 0 ? 0 : BASE_H + (k - 1) * FH + (FLOORS[k].kind === 'next' ? HOVER : 0));
  const heightOf = (k) => (k === 0 ? BASE_H : FH);
  const END = POUR + (N - 1) * T;

  // ── Render ──
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);
  const canvas = renderer.domElement;
  canvas.className = 'site-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  stage.prepend(canvas);

  const scene = new Scene();
  // Cámara ortográfica en axonometría: se lee como un plano, sin perspectiva
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
  const VIEW = new Vector3(1, 0.9, 1).normalize();
  camera.position.copy(VIEW).multiplyScalar(40);
  camera.lookAt(0, 0, 0);
  const COS_EL = Math.cos(Math.asin(VIEW.y));

  const ambient = new AmbientLight(0xffffff, 1.9);
  const sun = new DirectionalLight(0xffffff, 1.6);
  sun.position.set(0.3, 1, 0.7);
  scene.add(ambient, sun);

  // ── Materiales (se recolorean al cambiar de tema) ──
  const solid = () => new MeshLambertMaterial({ polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
  const M = {
    slab: solid(),
    glass: solid(),
    steel: solid(),
    mark: solid(),
    ghost: Object.assign(solid(), { transparent: true, opacity: 0.14, depthWrite: false }),
    edge: new LineBasicMaterial(),
    soft: new LineBasicMaterial({ transparent: true, opacity: 0.45 }),
    now: new LineBasicMaterial(),
    ink: new LineBasicMaterial({ transparent: true, opacity: 0.85 }),
    cable: new LineBasicMaterial(),
    dash: new LineDashedMaterial({ dashSize: 0.16, gapSize: 0.1 }),
    ground: new LineDashedMaterial({ dashSize: 0.2, gapSize: 0.14, transparent: true, opacity: 0.6 }),
  };

  function recolor() {
    const cs = getComputedStyle(site);
    const c = (v) => new Color(cs.getPropertyValue(v).trim());
    const bg = c('--bg');
    const accent = c('--accent');
    const text = c('--text');
    const mark = c('--mark');
    M.slab.color.copy(bg).lerp(accent, 0.06);
    M.glass.color.copy(bg).lerp(accent, 0.3);
    M.ghost.color.copy(accent);
    M.steel.color.copy(bg).lerp(text, 0.55);
    M.mark.color.copy(mark);
    M.edge.color.copy(accent);
    M.soft.color.copy(accent);
    M.now.color.copy(mark);
    M.ink.color.copy(text);
    M.cable.color.copy(text);
    M.dash.color.copy(accent);
    M.ground.color.copy(accent);
  }

  // Caja con aristas, apoyada en y0
  const box = (w, h, d, mat, line, y0 = 0, x = 0, z = 0) => {
    const geo = new BoxGeometry(w, h, d);
    const g = new Group();
    const mesh = new Mesh(geo, mat);
    const edges = new LineSegments(new EdgesGeometry(geo), line);
    if (line.isLineDashedMaterial) edges.computeLineDistances();
    g.add(mesh, edges);
    g.position.set(x, y0 + h / 2, z);
    return g;
  };

  // ── Plantas ──
  function makeFloor(f) {
    const g = new Group();
    if (f.kind === 'base') {
      g.add(box(W + 0.6, BASE_H, W + 0.6, M.slab, M.edge));
      return g;
    }
    const next = f.kind === 'next';
    const line = next ? M.dash : f.kind === 'now' ? M.now : M.edge;
    const core = W - 0.14;
    // Fachada acristalada + forjado superior algo más ancho
    g.add(box(core, FH - 0.12, core, next ? M.ghost : M.glass, line));
    g.add(box(W + 0.1, 0.12, W + 0.1, next ? M.ghost : M.slab, line, FH - 0.12));
    if (!next) {
      // Montantes del muro cortina, seis paños por fachada
      const h = FH - 0.12;
      const e = core / 2;
      const pts = [];
      for (let i = 1; i < 6; i++) {
        const u = -e + (i * core) / 6;
        pts.push(u, 0, e, u, h, e, u, 0, -e, u, h, -e, e, 0, u, e, h, u, -e, 0, u, -e, h, u);
      }
      g.add(new LineSegments(segments(pts), M.soft));
    }
    return g;
  }

  const floors = FLOORS.map((f) => {
    const g = makeFloor(f);
    scene.add(g);
    return g;
  });

  // Zona de acopio en el suelo, discontinua
  {
    const s = (W + 0.5) / 2;
    const { x, z } = PICK;
    const ring = new Line(segments([x - s, 0, z - s, x + s, 0, z - s, x + s, 0, z + s, x - s, 0, z + s, x - s, 0, z - s]), M.ground);
    ring.computeLineDistances();
    scene.add(ring);
  }

  // ── Grúa torre ──
  const crane = new Group();
  crane.position.copy(MAST);
  scene.add(crane);
  crane.add(box(1, 0.25, 1, M.steel, M.ink));
  {
    // Mástil en celosía: cuatro montantes y diagonales en zigzag por cara
    const s = 0.22;
    const pts = [];
    const C = [[-s, s], [s, s], [s, -s], [-s, -s]];
    for (const [x, z] of C) pts.push(x, 0, z, x, JIB_Y, z);
    for (let y = 0, k = 0; y < JIB_Y - 0.01; y += 0.5, k++) {
      for (let f = 0; f < 4; f++) {
        const [ax, az] = C[f];
        const [bx, bz] = C[(f + 1) % 4];
        const y1 = Math.min(JIB_Y, y + 0.5);
        if (k % 2) pts.push(ax, y, az, bx, y1, bz);
        else pts.push(bx, y, bz, ax, y1, az);
      }
    }
    crane.add(new LineSegments(segments(pts), M.ink));
  }

  // Parte giratoria: pluma, contrapluma, torreta, cabina y carro
  const slew = new Group();
  slew.position.y = JIB_Y;
  crane.add(slew);
  {
    const pts = [];
    const z = 0.18;
    const top = 0.42;
    const tip = JIB_L - 0.5;
    pts.push(0, 0, -z, JIB_L, 0, -z, 0, 0, z, JIB_L, 0, z, 0, top, 0, tip, top, 0);
    pts.push(tip, top, 0, JIB_L, 0, -z, tip, top, 0, JIB_L, 0, z);
    for (let x = 0; x < tip - 0.01; x += 0.45) {
      const m = Math.min(tip, x + 0.225);
      const n = Math.min(tip, x + 0.45);
      pts.push(x, 0, -z, m, top, 0, x, 0, z, m, top, 0, m, top, 0, n, 0, -z, m, top, 0, n, 0, z, x, 0, -z, x, 0, z);
    }
    // Contrapluma
    const cz = 0.25;
    pts.push(0, 0, -cz, -CJIB_L, 0, -cz, 0, 0, cz, -CJIB_L, 0, cz);
    for (let x = 0; x > -CJIB_L - 0.01; x -= 0.4) pts.push(x, 0, -cz, x, 0, cz);
    // Torreta y tirantes
    const apex = [0, 1.5, 0];
    for (const [x, zz] of [[-0.22, -0.22], [0.22, -0.22], [0.22, 0.22], [-0.22, 0.22]]) pts.push(x, 0, zz, ...apex);
    pts.push(...apex, JIB_L * 0.7, top, 0, ...apex, -CJIB_L, 0, -cz, ...apex, -CJIB_L, 0, cz);
    slew.add(new LineSegments(segments(pts), M.ink));
    slew.add(box(0.6, 0.55, 0.7, M.steel, M.ink, -0.45, -CJIB_L + 0.4)); // contrapeso
    slew.add(box(0.5, 0.45, 0.45, M.steel, M.ink, -0.5, 0.35, 0.45)); // cabina
  }
  const trolley = box(0.35, 0.12, 0.45, M.mark, M.ink, -0.14);
  const hook = box(0.2, 0.22, 0.2, M.mark, M.ink);
  const cable = new LineSegments(segments([0, 0, 0, 0, 0, 0]), M.cable);
  slew.add(trolley, hook, cable);
  // Eslingas del gancho a las cuatro esquinas de la carga (en coordenadas de mundo)
  const slings = new LineSegments(segments(new Array(24).fill(0)), M.cable);
  scene.add(slings);

  // ── Estado en el instante t ──
  // Ciclo de cada planta (u de 0 a 1): ir al acopio · bajar · izar · girar hasta la obra · bajar · soltar
  function craneAt(c, u) {
    const next = FLOORS[c].kind === 'next';
    const roof = BASE_H + (c - 1) * FH;
    const safe = Math.min(JIB_Y - 0.6, roof + 0.5 + FH + SLING);
    const place = bottom(c) + FH + SLING;
    const pick = FH + SLING;
    const prev = c === 1 ? safe : bottom(c - 1) + FH + SLING + 0.4;
    const S = AT_SITE;
    const K = AT_PICK;
    if (u < 0.22) {
      const v = seg(u, 0, 0.22);
      return { a: lerp(S.a, K.a, v), r: lerp(S.r, K.r, v), y: lerp(prev, safe, v), load: 'pick', grow: clamp01(u / 0.15) };
    }
    if (u < 0.32) return { a: K.a, r: K.r, y: lerp(safe, pick, seg(u, 0.22, 0.32)), load: 'pick' };
    if (u < 0.44) return { a: K.a, r: K.r, y: lerp(pick, safe, seg(u, 0.32, 0.44)), load: 'held' };
    if (u < 0.74) {
      const v = seg(u, 0.44, 0.74);
      return { a: lerp(K.a, S.a, v), r: lerp(K.r, S.r, v), y: safe, load: 'held' };
    }
    if (u < 0.9) return { a: S.a, r: S.r, y: lerp(safe, place, seg(u, 0.74, 0.9)), load: 'held' };
    if (next) return { a: S.a, r: S.r, y: place, load: 'held', done: true };
    return { a: S.a, r: S.r, y: lerp(place, place + 0.4, seg(u, 0.9, 1)), load: 'placed', done: true };
  }

  let t = still ? END + 1 : 0;
  const cornerY = new Array(N).fill(0);

  function update() {
    // Cimientos: se «hormigonan» creciendo desde el suelo
    const pour = clamp01(t / POUR);
    floors[0].scale.y = Math.max(0.001, ease(pour));
    floors[0].visible = true;
    labels[0].classList.toggle('on', pour > 0.8);
    cornerY[0] = BASE_H / 2;

    const c = Math.min(N - 1, Math.max(1, Math.floor((t - POUR) / T) + 1));
    const u = t < POUR ? 0 : clamp01((t - POUR - (c - 1) * T) / T);
    const st = craneAt(c, u);

    for (let k = 1; k < N; k++) {
      const g = floors[k];
      const on = k < c || (k === c && st.done);
      g.visible = k <= c && t >= POUR;
      g.scale.set(1, 1, 1);
      g.rotation.y = 0;
      if (k < c || (k === c && st.load === 'placed')) g.position.set(0, bottom(k), 0);
      else if (k === c && st.load === 'pick') {
        g.position.set(PICK.x, 0, PICK.z);
        if (st.grow !== undefined) g.scale.y = Math.max(0.001, ease(st.grow));
      }
      labels[k].classList.toggle('on', on && g.visible);
    }

    // Balanceo leve de la carga suspendida al terminar
    const idle = Math.max(0, t - END);
    const r = st.r + (idle ? Math.sin(idle * 1.1) * 0.06 : 0);
    const y = st.y + (idle ? Math.sin(idle * 0.8) * 0.05 : 0);
    slew.rotation.y = st.a;
    trolley.position.x = r;
    hook.position.set(r, y - JIB_Y - 0.11, 0);
    const cp = cable.geometry.attributes.position;
    cp.setXYZ(0, r, -0.14, 0);
    cp.setXYZ(1, r, y - JIB_Y, 0);
    cp.needsUpdate = true;

    const hx = MAST.x + r * Math.cos(st.a);
    const hz = MAST.z - r * Math.sin(st.a);
    const held = st.load === 'held' && t >= POUR;
    slings.visible = held;
    if (held) {
      const g = floors[c];
      const top = y - SLING;
      g.position.set(hx, top - FH, hz);
      g.rotation.y = idle ? Math.sin(idle * 0.7) * 0.03 : 0;
      const sp = slings.geometry.attributes.position;
      const e = W / 2 - 0.1;
      [[-e, -e], [e, -e], [e, e], [-e, e]].forEach(([dx, dz], i) => {
        sp.setXYZ(i * 2, hx, y - 0.22, hz);
        sp.setXYZ(i * 2 + 1, hx + dx, top, hz + dz);
      });
      sp.needsUpdate = true;
    }

    for (let k = 1; k < N; k++) cornerY[k] = floors[k].position.y + heightOf(k) / 2;
    if (replay) replay.hidden = still || t < END;
  }

  // ── Encaje en el hueco disponible y rótulos ──
  const FIT = [];
  {
    const s = W / 2 + 0.3;
    const roof = bottom(N - 1) + FH;
    for (const y of [0, roof]) for (const [x, z] of [[-s, -s], [s, -s], [s, s], [-s, s]]) FIT.push(new Vector3(x, y, z));
    const p = (W + 0.5) / 2;
    FIT.push(new Vector3(MAST.x, 0, MAST.z), new Vector3(MAST.x, JIB_Y + 1.5, MAST.z));
    for (const [x, z] of [[-p, -p], [p, -p], [p, p], [-p, p]]) FIT.push(new Vector3(PICK.x + x, 0, PICK.z + z));
    for (const { a } of [AT_SITE, AT_PICK]) {
      for (const L of [JIB_L, -CJIB_L - 0.3]) FIT.push(new Vector3(MAST.x + L * Math.cos(a), JIB_Y, MAST.z - L * Math.sin(a)));
    }
  }
  const v = new Vector3();
  let size = { w: 0, h: 0 };
  const GAP = 18;

  function fit() {
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    if (!w || !h) return;
    size = { w, h };
    renderer.setSize(w, h, false);
    camera.updateMatrixWorld();
    let [x0, y0, x1, y1] = [Infinity, Infinity, -Infinity, -Infinity];
    for (const p of FIT) {
      v.copy(p).applyMatrix4(camera.matrixWorldInverse);
      x0 = Math.min(x0, v.x);
      x1 = Math.max(x1, v.x);
      y0 = Math.min(y0, v.y);
      y1 = Math.max(y1, v.y);
    }
    // Hueco a la izquierda para la columna de rótulos. Si las plantas quedan muy juntas en pantalla (móvil),
    // los rótulos pasan a una leyenda bajo la obra
    const pad = 10;
    const scaleFor = (labelPx) => Math.max((x1 - x0) / (w - labelPx - pad * 2), (y1 - y0) / (h - pad * 2));
    let labelPx = Math.min(210, w * 0.36);
    let s = scaleFor(labelPx);
    const legend = (FH * COS_EL) / s < 22;
    // En leyenda solo se reserva el hueco de la foto (abajo a la izquierda, ver hero.css)
    if (legend) s = scaleFor((labelPx = 84));
    site.classList.toggle('is-legend', legend);
    site.classList.toggle('is-compact', (FH * COS_EL) / s < 34);
    const spare = (w - labelPx - pad * 2) - (x1 - x0) / s;
    camera.left = x0 - (labelPx + pad + spare / 2) * s;
    camera.right = camera.left + w * s;
    camera.bottom = y0 - (h * s - (y1 - y0)) / 2;
    camera.top = camera.bottom + h * s;
    camera.updateProjectionMatrix();
  }

  function placeLabels() {
    const { w, h } = size;
    if (site.classList.contains('is-legend')) {
      labels.forEach((el) => el.removeAttribute('style'));
      return;
    }
    labels.forEach((el, k) => {
      // Esquina delantera izquierda de la planta: en axonometría todas caen en la misma vertical
      const g = floors[k];
      v.set(g.position.x - W / 2, cornerY[k], g.position.z + W / 2).project(camera);
      const x = ((v.x + 1) / 2) * w;
      const y = ((1 - v.y) / 2) * h;
      el.style.transform = `translate(${(x - GAP).toFixed(1)}px, ${y.toFixed(1)}px) translate(-100%, -50%)`;
      el.style.maxWidth = `${Math.max(60, x - GAP - 4).toFixed(0)}px`;
    });
  }

  function draw() {
    update();
    placeLabels();
    renderer.render(scene, camera);
  }

  // ── Bucle: solo mientras la obra está en pantalla y la pestaña visible ──
  let visible = false;
  let raf = 0;
  let last = 0;
  const loop = (now) => {
    const dt = last ? Math.min(0.1, (now - last) / 1000) : 0;
    last = now;
    t += dt;
    draw();
    raf = requestAnimationFrame(loop);
  };
  const run = () => {
    const go = !still && visible && !document.hidden;
    if (go && !raf) {
      last = 0;
      raf = requestAnimationFrame(loop);
    } else if (!go && raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  };

  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    run();
  }).observe(site);
  document.addEventListener('visibilitychange', run);
  new ResizeObserver(() => {
    fit();
    draw();
  }).observe(stage);
  // Cambio de tema (data-theme en <html>): nuevos colores
  new MutationObserver(() => {
    recolor();
    draw();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] });
  replay?.addEventListener('click', () => {
    t = 0;
    run();
  });

  recolor();
  fit();
  draw();
  site.classList.add('is-3d');
  run();
}
