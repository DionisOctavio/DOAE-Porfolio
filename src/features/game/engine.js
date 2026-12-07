// Motor del juego «Conóceme»: estado, economía, entrada (ratón, táctil, teclado) y bucle de dibujo.
// Se carga con import() dinámico la primera vez que se abre la pestaña.
import { $, $$, reduceMotion, isCalm } from '../../shared/dom.js';
import { T, readColors, makePainter } from './sprites.js';
import { RESOURCES, START, NO_COFFEE, LOOKS, MILESTONES, TOOLS, HOME, FINAL, MAP, isWater, INITIAL, FINISHED } from './data.js';

const SAVE_KEY = 'doae-conoceme-v1';
const { w: MW, h: MH } = MAP;
const RES = Object.keys(RESOURCES);
const DEFS = Object.fromEntries([[HOME.id, HOME], ...MILESTONES.map((m) => [m.id, m]), ['cafe', TOOLS.find((t) => t.id === 'cafe')]]);
const fmt = (n) => (n >= 1000 ? `${(n / 1000).toFixed(1)}k` : Math.floor(n).toString());
const calm = () => reduceMotion || isCalm();

export function startGame(root) {
  const canvas = $('.game-canvas', root);
  const ctx = canvas.getContext('2d');
  canvas.width = MW * T;
  canvas.height = MH * T;
  let C = readColors();
  let P = makePainter(ctx, C);

  // ── Estado ──────────────────────────────────────────
  let S;
  let occ; // ocupación por casilla: null | 'road' | 'tree' | índice de edificio
  let tool = null; // null = inspeccionar
  let cur = { x: 4, y: 9, show: false };
  let painting = false;
  let particles = [];
  let clock = 0;
  let pulse = 0;

  const fresh = (layout = INITIAL) => ({
    res: { ...START },
    buildings: layout.buildings.map((b) => ({ ...b })),
    roads: layout.roads.map((p) => [...p]),
    trees: layout.trees.map((p) => [...p]),
    speed: S?.speed || 1,
    seen: [],
  });

  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(SAVE_KEY));
      if (raw && Array.isArray(raw.buildings)) return { ...fresh(), ...raw };
    } catch { /* partida corrupta: se empieza de nuevo */ }
    return fresh();
  }
  const save = () => {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch { /* sin almacenamiento: se juega igual */ }
  };

  const size = (id) => ({ w: LOOKS[id].w, h: LOOKS[id].h });
  const inMap = (x, y) => x >= 0 && y >= 0 && x < MW && y < MH;
  const at = (x, y) => (inMap(x, y) ? occ[y * MW + x] : undefined);
  const isRoad = (x, y) => at(x, y) === 'road';

  function rebuild() {
    occ = new Array(MW * MH).fill(null);
    S.roads.forEach(([x, y]) => (occ[y * MW + x] = 'road'));
    S.trees.forEach(([x, y]) => (occ[y * MW + x] = 'tree'));
    S.buildings.forEach((b, i) => {
      const { w, h } = size(b.id);
      Object.assign(b, { w, h });
      for (let y = b.y; y < b.y + h; y++) for (let x = b.x; x < b.x + w; x++) occ[y * MW + x] = i;
    });
    // Activo = al menos una casilla vecina de la huella es carretera
    S.buildings.forEach((b) => {
      // La casa siempre produce: así nunca se queda la partida sin café para reconstruir calles
      b.active = b.id === HOME.id;
      for (let x = b.x - 1; x <= b.x + b.w; x++)
        for (let y = b.y - 1; y <= b.y + b.h; y++) {
          const edge = x === b.x - 1 || x === b.x + b.w || y === b.y - 1 || y === b.y + b.h;
          const corner = (x === b.x - 1 || x === b.x + b.w) && (y === b.y - 1 || y === b.y + b.h);
          if (edge && !corner && isRoad(x, y)) b.active = true;
        }
    });
  }

  const built = () => new Set(S.buildings.map((b) => b.id));
  const next = () => MILESTONES.find((m) => !built().has(m.id));
  const cafes = () => S.buildings.filter((b) => b.id === 'cafe').length;

  function costOf(id) {
    if (id === 'cafe') return { know: Math.round(12 * 1.35 ** cafes()) };
    if (id === 'road') return { cafe: 1 };
    if (id === 'bridge') return { cafe: 3 };
    if (id === 'tree') return { cafe: 1 };
    if (id === 'bulldoze') return {};
    return DEFS[id]?.cost || {};
  }
  const missing = (cost) => Object.entries(cost).filter(([k, v]) => S.res[k] < v);
  const pay = (cost) => Object.entries(cost).forEach(([k, v]) => (S.res[k] -= v));

  // ── Economía ────────────────────────────────────────
  function rates() {
    const net = Object.fromEntries(RES.map((k) => [k, 0]));
    const boost = Object.fromEntries(RES.map((k) => [k, 1]));
    const act = S.buildings.filter((b) => b.active);
    act.forEach((b) => Object.entries(DEFS[b.id].boost || {}).forEach(([k, v]) => (boost[k] *= v)));
    // Sin café los consumidores trabajan al NO_COFFEE
    const short = S.res.cafe <= 0.01;
    for (const b of act) {
      const d = DEFS[b.id];
      const eff = short && d.use?.cafe ? NO_COFFEE : 1;
      Object.entries(d.prod || {}).forEach(([k, v]) => (net[k] += v * boost[k] * eff));
      Object.entries(d.use || {}).forEach(([k, v]) => (net[k] -= v * eff));
    }
    return { net, short };
  }

  function step(dt) {
    const { net } = rates();
    for (const k of RES) S.res[k] = Math.max(0, S.res[k] + net[k] * dt);
    pulse += dt;
    if (pulse >= 1.5) {
      pulse = 0;
      if (!calm())
        S.buildings.forEach((b) => {
          const prod = DEFS[b.id].prod || {};
          const k = Object.keys(prod)[0];
          if (b.active && k) particles.push({ x: (b.x + b.w / 2) * T, y: b.y * T, life: 1, c: RESOURCES[k].color });
        });
    }
  }

  // ── Acciones ────────────────────────────────────────
  function say(msg) {
    $('.game-status', root).textContent = msg;
  }

  function canPlace(id, x, y) {
    const { w, h } = id === 'road' || id === 'tree' ? { w: 1, h: 1 } : size(id);
    for (let yy = y; yy < y + h; yy++)
      for (let xx = x; xx < x + w; xx++) {
        if (!inMap(xx, yy) || at(xx, yy) !== null) return false;
        if (isWater(xx, yy) && id !== 'road') return false;
      }
    return true;
  }

  function apply(x, y, fromDrag = false) {
    if (!inMap(x, y)) return;
    const o = at(x, y);

    if (!tool) {
      if (typeof o === 'number') showCard(S.buildings[o].id);
      return;
    }

    if (tool === 'bulldoze') {
      if (o === 'road') S.roads = S.roads.filter(([a, b]) => a !== x || b !== y);
      else if (o === 'tree') S.trees = S.trees.filter(([a, b]) => a !== x || b !== y);
      else if (typeof o === 'number') {
        if (S.buildings[o].id !== 'cafe') return fromDrag || say('Los hitos de la trayectoria no se derriban.');
        S.buildings.splice(o, 1);
      } else return;
      return commit();
    }

    const kind = tool === 'road' && isWater(x, y) ? 'bridge' : tool;
    if (!canPlace(tool, x, y)) return fromDrag || say(isWater(x, y) ? 'Sobre el Ebro solo se pueden tender puentes.' : 'Ese terreno ya está ocupado.');
    const cost = costOf(kind);
    const lack = missing(cost);
    if (lack.length) {
      painting = false;
      return say(`Faltan recursos: ${lack.map(([k, v]) => `${Math.ceil(v - S.res[k])} de ${RESOURCES[k].name}`).join(', ')}.`);
    }
    pay(cost);

    if (tool === 'road') S.roads.push([x, y]);
    else if (tool === 'tree') S.trees.push([x, y]);
    else {
      S.buildings.push({ id: tool, x, y });
      const placed = tool;
      if (placed !== 'cafe') {
        setTool(null);
        commit();
        const b = S.buildings[S.buildings.length - 1];
        say(b.active ? `${DEFS[placed].name} construido. Nueva ficha en el expediente.` : `${DEFS[placed].name} construido. Conéctalo a una carretera para que produzca.`);
        showCard(placed, true);
        return;
      }
    }
    commit();
  }

  function commit() {
    rebuild();
    renderUI();
    save();
  }

  function setTool(id) {
    tool = id;
    // Solo se bloquea el desplazamiento táctil sobre el mapa mientras se construye
    canvas.classList.toggle('is-building', Boolean(id));
    $$('.tool-btn', root).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.tool === id)));
    const hint = id ? TOOLS.find((t) => t.id === id)?.hint || `Coloca ${DEFS[id].name} junto a una carretera.` : 'Modo inspección: pulsa un edificio para ver su ficha.';
    say(hint);
  }

  // ── Fichas ──────────────────────────────────────────
  function showCard(id, isNew = false) {
    const d = DEFS[id];
    const box = $('.game-card', root);
    if (id === 'cafe') {
      box.innerHTML = `<p class="gc-period">Servicio</p><h3 class="gc-title">Cafetería</h3><p>${d.hint}</p>`;
      return;
    }
    const c = d.card;
    if (!S.seen.includes(id)) S.seen.push(id);
    const done = MILESTONES.every((m) => built().has(m.id));
    box.innerHTML = `
      ${isNew ? '<p class="gc-new">Ficha desbloqueada</p>' : ''}
      <p class="gc-period">${c.period}</p>
      <h3 class="gc-title">${c.title}</h3>
      <p>${c.text}</p>
      <a class="link-arrow" href="${c.link}">Ver en el portfolio <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
      ${isNew && done ? finalHTML() : ''}`;
    renderLog();
    save();
  }

  const finalHTML = () => `
    <div class="gc-final">
      <p class="gc-new">${FINAL.title}</p>
      <p>${FINAL.text}</p>
      <a class="btn btn-primary btn-sm" href="#contacto"><i class="fa-solid fa-paper-plane" aria-hidden="true"></i>Contactar</a>
    </div>`;

  // ── Interfaz HTML (HUD, herramientas, expediente) ───
  function renderHUD() {
    const { net, short } = rates();
    for (const k of RES) {
      const el = $(`.hud-res[data-res="${k}"]`, root);
      $('.hud-val', el).textContent = fmt(S.res[k]);
      const n = net[k];
      $('.hud-rate', el).textContent = `${n >= 0 ? '+' : ''}${n.toFixed(1)}/s`;
      el.classList.toggle('is-low', k === 'cafe' && short);
    }
    // Botones: coste en rojo si no llega
    $$('.tool-btn[data-tool]', root).forEach((btn) => {
      const id = btn.dataset.tool;
      const cost = costOf(id);
      btn.classList.toggle('is-short', missing(cost).length > 0);
    });
  }

  const costHTML = (cost) =>
    Object.entries(cost)
      .map(([k, v]) => `<span class="cost" style="--c: var(${RESOURCES[k].color})"><i class="${RESOURCES[k].icon}" aria-hidden="true"></i>${v}<span class="visually-hidden"> de ${RESOURCES[k].name}</span></span>`)
      .join('') || '<span class="cost">gratis</span>';

  function renderTools() {
    const has = built();
    const n = next();
    const items = TOOLS.filter((t) => !t.unlockAfter || has.has(t.unlockAfter)).map(
      (t) => `<button type="button" class="tool-btn" data-tool="${t.id}" aria-pressed="${tool === t.id}">
        <i class="${t.icon}" aria-hidden="true"></i><span class="tool-name">${t.name}</span>${costHTML(costOf(t.id))}</button>`,
    );
    if (n)
      items.unshift(`<button type="button" class="tool-btn tool-next" data-tool="${n.id}" aria-pressed="${tool === n.id}">
        <span class="tool-tag">Siguiente hito ${MILESTONES.indexOf(n) + 1}/${MILESTONES.length}</span>
        <span class="tool-name">${n.name}</span>${costHTML(n.cost)}</button>`);
    $('.game-tools', root).innerHTML = items.join('');
  }

  function renderLog() {
    const has = built();
    const all = [HOME, ...MILESTONES];
    $('.game-progress', root).textContent = `${has.size - (has.has('cafe') ? 1 : 0)}/${all.length}`;
    $('.game-log', root).innerHTML = all
      .map((m, i) => {
        const open = has.has(m.id);
        return `<li><button type="button" class="log-item${open ? '' : ' is-locked'}" data-card="${m.id}"${open ? '' : ' disabled'}>
          <span class="log-n">${String(i).padStart(2, '0')}</span>${open ? m.card.title : '<span aria-hidden="true">???</span><span class="visually-hidden">Bloqueada</span>'}</button></li>`;
      })
      .join('');
  }

  function renderUI() {
    renderTools();
    renderHUD();
    renderLog();
    $('.game-speed', root).textContent = `x${S.speed}`;
  }

  // ── Dibujo ──────────────────────────────────────────
  const waterAround = (x, y) => [[0, -1], [1, 0], [0, 1], [-1, 0]].map(([dx, dy]) => inMap(x + dx, y + dy) && isWater(x + dx, y + dy));
  const roadAround = (x, y) => [[0, -1], [1, 0], [0, 1], [-1, 0]].map(([dx, dy]) => isRoad(x + dx, y + dy));

  function draw() {
    const time = calm() ? 0 : clock;
    for (let y = 0; y < MH; y++)
      for (let x = 0; x < MW; x++) {
        if (isWater(x, y)) P.water(x, y, time);
        else P.grass(x, y, waterAround(x, y));
        if (isRoad(x, y)) P.road(x, y, roadAround(x, y), isWater(x, y));
      }
    // De arriba abajo para que lo de delante tape lo de detrás
    const things = [
      ...S.trees.map(([x, y]) => ({ y, d: () => P.tree(x, y) })),
      ...S.buildings.map((b) => ({ y: b.y + b.h, d: () => P.building(b, LOOKS[b.id], { inactive: !b.active, time, calm: calm(), lit: true }) })),
    ].sort((a, b) => a.y - b.y);
    things.forEach((t) => t.d());

    // Fantasma del edificio a colocar
    if (cur.show && tool) {
      const one = ['road', 'tree', 'bulldoze'].includes(tool);
      const { w, h } = one ? { w: 1, h: 1 } : size(tool);
      const ok = tool === 'bulldoze' ? at(cur.x, cur.y) !== null : canPlace(tool, cur.x, cur.y) && !missing(costOf(tool)).length;
      if (!one) {
        ctx.globalAlpha = 0.6;
        P.building({ x: cur.x, y: cur.y, w, h }, LOOKS[tool], { time });
        ctx.globalAlpha = 1;
      }
      P.cursor(cur.x, cur.y, w, h, ok);
    } else if (cur.show) P.cursor(cur.x, cur.y, 1, 1, true);

    // Partículas de producción
    particles = particles.filter((p) => (p.life -= 0.02) > 0);
    for (const p of particles) {
      ctx.globalAlpha = Math.min(1, p.life * 2);
      P.r(p.x - 2, p.y - 6 - (1 - p.life) * 14, 4, 4, '--px-outline');
      P.r(p.x - 1, p.y - 5 - (1 - p.life) * 14, 2, 2, p.c);
    }
    ctx.globalAlpha = 1;
  }

  // ── Bucle (solo con la pestaña visible) ─────────────
  let raf = 0, last = 0, hudT = 0, saveT = 0;
  function frame(now) {
    const dt = Math.min(0.1, (now - (last || now)) / 1000);
    last = now;
    clock += dt;
    step(dt * S.speed);
    hudT += dt;
    saveT += dt;
    if (hudT > 0.25) { hudT = 0; renderHUD(); }
    if (saveT > 5) { saveT = 0; save(); }
    draw();
    raf = requestAnimationFrame(frame);
  }
  const play = () => { if (!raf) { last = 0; raf = requestAnimationFrame(frame); } };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; save(); };

  // ── Entrada ─────────────────────────────────────────
  const tileOf = (e) => {
    const r = canvas.getBoundingClientRect();
    return { x: Math.floor(((e.clientX - r.left) / r.width) * MW), y: Math.floor(((e.clientY - r.top) / r.height) * MH) };
  };
  // Táctil con el mapa más ancho que la pantalla (móvil): el arrastre desplaza el mapa,
  // así que se construye al levantar el dedo y solo si no se ha movido (un toque)
  const mapBox = canvas.parentElement;
  const tapMode = (e) => e.pointerType === 'touch' && mapBox.scrollWidth > mapBox.clientWidth + 1;
  let tap = null;
  canvas.addEventListener('pointermove', (e) => {
    const t = tileOf(e);
    const moved = t.x !== cur.x || t.y !== cur.y;
    cur = { ...t, show: true };
    if (painting && moved && ['road', 'tree', 'bulldoze'].includes(tool)) apply(t.x, t.y, true);
  });
  canvas.addEventListener('pointerleave', () => { if (!tap) cur.show = false; painting = false; });
  canvas.addEventListener('pointerdown', (e) => {
    const t = tileOf(e);
    cur = { ...t, show: true };
    if (tapMode(e)) {
      tap = { x: e.clientX, y: e.clientY };
      return;
    }
    painting = ['road', 'tree', 'bulldoze'].includes(tool);
    if (painting) canvas.setPointerCapture(e.pointerId);
    apply(t.x, t.y);
  });
  canvas.addEventListener('pointerup', (e) => {
    if (tap && Math.hypot(e.clientX - tap.x, e.clientY - tap.y) < 10) {
      const t = tileOf(e);
      cur = { ...t, show: true };
      apply(t.x, t.y);
    }
    tap = null;
  });
  canvas.addEventListener('pointercancel', () => (tap = null));
  addEventListener('pointerup', () => (painting = false));

  canvas.addEventListener('keydown', (e) => {
    const moves = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] };
    if (moves[e.key]) {
      e.preventDefault();
      const [dx, dy] = moves[e.key];
      cur = { x: Math.max(0, Math.min(MW - 1, cur.x + dx)), y: Math.max(0, Math.min(MH - 1, cur.y + dy)), show: true };
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      cur.show = true;
      apply(cur.x, cur.y);
    } else if (e.key === 'Escape' && tool) {
      e.preventDefault();
      setTool(null);
    }
  });
  canvas.addEventListener('focus', () => (cur.show = true));
  canvas.addEventListener('blur', () => (cur.show = false));

  // Delegación: un único listener para todos los botones del juego
  let resetArmed = 0;
  root.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn || !root.contains(btn)) return;
    if (btn.dataset.tool) setTool(tool === btn.dataset.tool ? null : btn.dataset.tool);
    else if (btn.dataset.card) showCard(btn.dataset.card);
    else if (btn.classList.contains('game-speed')) {
      S.speed = S.speed >= 4 ? 1 : S.speed * 2;
      renderUI();
    } else if (btn.classList.contains('game-finish')) {
      S = { ...fresh(FINISHED), seen: [HOME.id, ...MILESTONES.map((m) => m.id)] };
      S.res = { cafe: 200, know: 300, code: 400, rep: 200 };
      setTool(null);
      commit();
      showCard('hiberus');
      $('.game-card', root).insertAdjacentHTML('beforeend', finalHTML());
      say('Ciudad terminada: todas las fichas están abiertas en el expediente.');
    } else if (btn.classList.contains('game-reset')) {
      if (Date.now() - resetArmed > 4000) {
        resetArmed = Date.now();
        btn.textContent = '¿Seguro? Pulsa otra vez';
        setTimeout(() => (btn.textContent = 'Reiniciar'), 4000);
        return;
      }
      resetArmed = 0;
      btn.textContent = 'Reiniciar';
      S = fresh();
      setTool(null);
      commit();
      showCard(HOME.id);
      say('Partida nueva. Empieza por el taller de robótica.');
    }
  });

  // Al cambiar de tema se releen los colores por si la paleta pixel cambia
  new MutationObserver(() => { C = readColors(); P = makePainter(ctx, C); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  // ── Arranque ───────────────────────────────────────
  S = load();
  rebuild();
  renderUI();
  showCard(S.seen.length ? S.seen[S.seen.length - 1] : HOME.id);
  setTool(null);
  if (calm()) draw();

  // Con movimiento reducido el bucle sigue (la economía avanza), pero draw() fija el reloj y no hay partículas
  return { play, stop };
}
