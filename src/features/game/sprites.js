// Pixel art dibujado por código: sin imágenes que descargar y con los colores de palette.css (--px-*).
export const T = 16; // lado de una casilla en píxeles lógicos

// Iconos de 7×7 que van en el cartel de cada edificio
const GLYPHS = {
  house: ['...#...', '..###..', '.#####.', '#######', '.#...#.', '.#.#.#.', '.#.#.#.'],
  robot: ['..#.#..', '.#####.', '.#.#.#.', '.#####.', '..###..', '.#####.', '.#...#.'],
  plug: ['.#...#.', '.#...#.', '#######', '#######', '.#####.', '..###..', '...#...'],
  code: ['#......', '.#.....', '..#....', '.#.....', '#..####', '.......', '.......'],
  burger: ['.#####.', '#######', '.......', '#######', '.......', '#######', '.#####.'],
  headset: ['..###..', '.#...#.', '#.....#', '##...##', '##...##', '......#', '....##.'],
  trophy: ['#######', '#.###.#', '.#####.', '..###..', '...#...', '..###..', '.#####.'],
  cloud: ['.......', '..##...', '.####..', '.#####.', '#######', '#######', '.......'],
  heart: ['.##.##.', '#######', '#######', '.#####.', '..###..', '...#...', '.......'],
  H: ['##...##', '##...##', '##...##', '#######', '##...##', '##...##', '##...##'],
};

// Ruido determinista por casilla: el césped no «parpadea» entre fotogramas
export const hash = (x, y) => {
  let h = (x * 374761393 + y * 668265263) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
};

// Lee todas las variables --px-* una vez (y al cambiar de tema, por si se adaptan)
export function readColors() {
  const cs = getComputedStyle(document.documentElement);
  const names = [
    'grass-1', 'grass-2', 'grass-3', 'water-1', 'water-2', 'sand', 'road', 'road-line', 'curb', 'tree-1', 'tree-2',
    'trunk', 'shadow', 'outline', 'window', 'window-lit', 'wall-1', 'wall-2', 'wall-3', 'wall-4', 'wall-5', 'wall-6',
    'roof-1', 'roof-2', 'roof-3', 'roof-4', 'roof-5', 'roof-6', 'glass', 'glass-dark', 'door', 'sign', 'white',
    'cursor', 'cursor-bad', 'hud-bg', 'hud-text', 'coffee', 'code', 'know', 'rep',
  ];
  const C = {};
  for (const n of names) C[`--px-${n}`] = cs.getPropertyValue(`--px-${n}`).trim() || '#f0f';
  return C;
}

export function makePainter(ctx, C) {
  const r = (x, y, w, h, c) => {
    ctx.fillStyle = C[c] || c;
    ctx.fillRect(x, y, w, h);
  };
  // Sombreado: capa oscura semitransparente sobre lo ya pintado
  const shade = (x, y, w, h, a = 0.18, c = '--px-outline') => {
    ctx.globalAlpha *= a;
    r(x, y, w, h, c);
    ctx.globalAlpha /= a;
  };
  const glyph = (name, x, y, c = '--px-white') => {
    const g = GLYPHS[name];
    if (!g) return;
    ctx.fillStyle = C[c];
    g.forEach((row, j) => [...row].forEach((ch, i) => ch === '#' && ctx.fillRect(x + i, y + j, 1, 1)));
  };

  // ── Suelo ───────────────────────────────────────────
  function grass(tx, ty, waterAround) {
    const X = tx * T, Y = ty * T;
    r(X, Y, T, T, '--px-grass-1');
    for (let k = 0; k < 6; k++) {
      const h = hash(tx * 7 + k, ty * 13 - k);
      r(X + Math.floor(h * 15), Y + Math.floor(hash(k, h * 99) * 15), 1, h > 0.5 ? 2 : 1, h > 0.5 ? '--px-grass-2' : '--px-grass-3');
    }
    // Orilla de arena hacia el río
    const [n, e, s, w] = waterAround;
    if (n) r(X, Y, T, 3, '--px-sand');
    if (s) r(X, Y + T - 3, T, 3, '--px-sand');
    if (w) r(X, Y, 3, T, '--px-sand');
    if (e) r(X + T - 3, Y, 3, T, '--px-sand');
  }

  function water(tx, ty, time) {
    const X = tx * T, Y = ty * T;
    r(X, Y, T, T, '--px-water-1');
    for (let k = 0; k < 3; k++) {
      const h = hash(tx + k * 31, ty - k * 17);
      const off = Math.floor((h * 16 + time * 4) % 16);
      r(X + ((off + k * 5) % 13), Y + 3 + k * 5, 3, 1, '--px-water-2');
    }
  }

  // Carretera con autotiling: bordillos donde no sigue, línea central en tramos rectos
  function road(tx, ty, [n, e, s, w], bridge) {
    const X = tx * T, Y = ty * T;
    r(X, Y, T, T, '--px-road');
    const edge = bridge ? '--px-trunk' : '--px-curb';
    if (!n) r(X, Y, T, 1, edge);
    if (!s) r(X, Y + T - 1, T, 1, edge);
    if (!w) r(X, Y, 1, T, edge);
    if (!e) r(X + T - 1, Y, 1, T, edge);
    const hor = e || w, ver = n || s;
    if (hor && !ver) for (let i = 1; i < T; i += 6) r(X + i, Y + 7, 3, 1, '--px-road-line');
    else if (ver && !hor) for (let i = 1; i < T; i += 6) r(X + 7, Y + i, 1, 3, '--px-road-line');
    else if (!hor && !ver) r(X + 6, Y + 6, 4, 4, '--px-road-line');
  }

  function tree(tx, ty) {
    const X = tx * T, Y = ty * T;
    shade(X + 4, Y + 12, 10, 3, 0.25);
    r(X + 7, Y + 9, 2, 5, '--px-trunk');
    r(X + 3, Y + 3, 10, 7, '--px-outline');
    r(X + 4, Y + 2, 8, 9, '--px-outline');
    r(X + 4, Y + 3, 8, 7, '--px-tree-1');
    r(X + 5, Y + 3, 4, 3, '--px-tree-2');
  }

  // ── Edificios ───────────────────────────────────────
  // b: {x,y,w,h} en casillas · look: LOOKS[id] · opts: {inactive, time, lit}
  function building(b, look, opts = {}) {
    const X = b.x * T, Y = b.y * T, W = b.w * T, H = b.h * T;
    const tall = look.roofType === 'glass';
    const L = look.roofType === 'plaza' ? 0 : tall ? 20 : b.w * b.h === 1 ? 4 : 8; // altura sobre la huella
    const top = Y - L;

    shade(X + 3, Y + 3, W - 2, H - 2, 0.3);

    if (look.roofType === 'plaza') return plaza(X, Y, W, H, look, opts);

    const roofH = tall ? 6 : Math.round((H + L) * 0.45);
    const wallTop = top + roofH;
    // Contorno + fachada
    r(X, top - 1, W, H + L, '--px-outline');
    r(X + 1, wallTop, W - 2, Y + H - 2 - wallTop, tall ? '--px-glass' : look.wall);
    shade(X + W - 4, wallTop, 3, Y + H - 2 - wallTop, 0.15);

    if (tall) {
      // Torre de cristal: muro cortina con montantes
      for (let yy = wallTop + 2; yy < Y + H - 4; yy += 4) r(X + 1, yy, W - 2, 1, '--px-glass-dark');
      for (let xx = X + 5; xx < X + W - 2; xx += 6) r(xx, wallTop, 1, Y + H - 2 - wallTop, '--px-glass-dark');
      r(X + 1, top, W - 2, roofH, look.roof);
      crane(X + W - 6, top, opts.time || 0);
    } else {
      // Ventanas en rejilla; algunas encendidas
      for (let yy = wallTop + 3; yy <= Y + H - 10; yy += 6)
        for (let xx = X + 4; xx <= X + W - 7; xx += 6) {
          const lit = opts.lit && hash(xx, yy) > 0.45;
          r(xx, yy, 3, 3, lit ? '--px-window-lit' : '--px-window');
        }
      // Puerta centrada
      if (b.w * b.h > 1) r(X + W / 2 - 2, Y + H - 8, 4, 6, '--px-door');
      roof(X, top, W, roofH, look, b);
    }

    // Cartel con el icono del hito
    if (look.glyph && b.w * b.h > 1) {
      const px = Math.round(X + W / 2 - 5), py = Math.max(top + 1, Math.round(top + roofH / 2 - 5));
      r(px, py, 11, 11, '--px-outline');
      r(px + 1, py + 1, 9, 9, look.sign || '--px-hud-bg');
      glyph(look.glyph, px + 2, py + 2);
    }

    // Sin carretera: aviso parpadeante (sin parpadeo si hay movimiento reducido)
    if (opts.inactive && (opts.calm || Math.floor((opts.time || 0) * 2) % 2 === 0)) {
      const ix = X + W / 2 - 3, iy = top - 11;
      r(ix, iy, 7, 9, '--px-outline');
      r(ix + 1, iy + 1, 5, 7, '--px-cursor-bad');
      r(ix + 3, iy + 2, 1, 3, '--px-white');
      r(ix + 3, iy + 6, 1, 1, '--px-white');
    }
  }

  function roof(X, top, W, roofH, look, b) {
    const x0 = X + 1, w0 = W - 2;
    switch (look.roofType) {
      case 'gable':
        r(X, top, W, roofH, look.roof);
        for (let yy = top + 1; yy < top + roofH; yy += 2) shade(X, yy, W, 1, 0.2);
        r(X, top + Math.floor(roofH / 2), W, 1, '--px-outline');
        break;
      case 'dome': {
        r(x0, top, w0, roofH, look.roof);
        shade(x0, top + roofH - 2, w0, 2, 0.25);
        const cx = X + W / 2, rad = Math.min(w0 / 2 - 2, roofH);
        for (let j = 0; j < rad; j++) {
          const half = Math.round(Math.sqrt(rad * rad - (rad - j) ** 2));
          r(cx - half, top + roofH - rad + j - 1, half * 2, 1, j % 3 ? '--px-wall-1' : '--px-white');
        }
        break;
      }
      case 'awning':
        r(x0, top, w0, roofH + 2, '--px-white');
        for (let xx = x0; xx < x0 + w0; xx += 4) r(xx, top, 2, roofH + 2, look.roof);
        shade(x0, top + roofH + 1, w0, 1, 0.3);
        r(X + W / 2 - 2, top + roofH + 4, 4, 3, '--px-coffee');
        break;
      default:
        // Cubierta plana con peto y máquinas de clima
        r(x0, top, w0, roofH, look.roof);
        r(x0 + 1, top + 1, w0 - 2, roofH - 2, look.roof);
        shade(x0 + 1, top + 1, w0 - 2, 1, 0.3);
        r(x0 + 2, top + 2, 4, 3, '--px-wall-1');
        if (b.w > 1) r(x0 + w0 - 7, top + 2, 4, 3, '--px-wall-1');
    }
  }

  function plaza(X, Y, W, H, look, opts) {
    r(X, Y, W, H, '--px-sand');
    r(X, Y + H / 2 - 2, W, 4, '--px-road-line');
    r(X + W / 2 - 2, Y, 4, H, '--px-road-line');
    // Fuente central
    r(X + W / 2 - 5, Y + H / 2 - 5, 10, 10, '--px-outline');
    r(X + W / 2 - 4, Y + H / 2 - 4, 8, 8, '--px-water-1');
    r(X + W / 2 - 1, Y + H / 2 - 3 - (opts.calm ? 0 : Math.floor((opts.time || 0) * 3) % 2), 2, 4, '--px-water-2');
    for (const [dx, dy] of [[0, 0], [W - T, 0], [0, H - T], [W - T, H - T]]) tree((X + dx) / T, (Y + dy) / T);
    glyph(look.glyph, X + W / 2 - 3, Y + 1, '--px-roof-1');
  }

  // Grúa: guiño a la construcción (AECO)
  function crane(x, top, time) {
    const y0 = top - 14;
    r(x, y0, 2, 14, '--px-sign');
    r(x - 10, y0, 16, 2, '--px-sign');
    r(x + 4, y0 + 2, 2, 3, '--px-outline');
    const hook = x - 8 + Math.floor((Math.sin(time) + 1) * 3);
    r(hook, y0 + 2, 1, 5, '--px-outline');
    r(hook - 1, y0 + 7, 3, 2, '--px-wall-1');
  }

  // Cursor de selección: amarillo si se puede construir, rojo si no
  function cursor(x, y, w, h, ok) {
    const c = ok ? '--px-cursor' : '--px-cursor-bad';
    const X = x * T, Y = y * T, W = w * T, H = h * T;
    r(X, Y, W, 2, c); r(X, Y + H - 2, W, 2, c);
    r(X, Y, 2, H, c); r(X + W - 2, Y, 2, H, c);
  }

  return { grass, water, road, tree, building, cursor, r };
}
