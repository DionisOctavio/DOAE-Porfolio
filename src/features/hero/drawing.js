// Dibujo isométrico en SVG de la «ciudad» de la trayectoria (edificios = etapas, de izquierda a derecha
// en orden cronológico), con rótulos, grúa de obra y rejilla del suelo. Sin imágenes externas.
import { CITY } from './data.js';

const U = 26; // unidad de rejilla en px
const COS = Math.cos(Math.PI / 6) * U;
const SIN = Math.sin(Math.PI / 6) * U;
const ZU = U * 0.85;

// Caja envolvente de todo lo dibujado: el viewBox se ajusta solo al contenido
let box;
const grow = (x, y) => {
  box[0] = Math.min(box[0], x);
  box[1] = Math.min(box[1], y);
  box[2] = Math.max(box[2], x);
  box[3] = Math.max(box[3], y);
};
const iso = (x, y, z = 0) => [(x - y) * COS, (x + y) * SIN - z * ZU];
const pt = (p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`;
const poly = (pts, cls, i) => {
  pts.forEach((p) => grow(...p));
  return `<polygon class="${cls} draw" style="--i:${i}" pathLength="1" points="${pts.map(pt).join(' ')}"/>`;
};
const line = (a, b, cls, i) => {
  grow(...a);
  grow(...b);
  return `<line class="${cls} draw" style="--i:${i}" pathLength="1" x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}"/>`;
};

// Ventanas en una fachada: f(u, z) da el punto de la fachada a lo largo de su anchura u
function windows(f, width, h, i) {
  let s = '';
  for (let z = 0.4; z + 0.55 < h; z += 0.8) {
    for (let u = 0.28; u + 0.4 < width; u += 0.6) {
      s += poly([f(u, z), f(u + 0.3, z), f(u + 0.3, z + 0.4), f(u, z + 0.4)], 'win', i);
    }
  }
  return s;
}

function building(b, i) {
  const { x, y, w, d, h } = b;
  const A = (z) => iso(x, y, z);
  const B = (z) => iso(x + w, y, z);
  const C = (z) => iso(x + w, y + d, z);
  const D = (z) => iso(x, y + d, z);
  let s = '';
  // La grúa va detrás de la torre: se dibuja antes para que la fachada la tape
  if (b.crane) s += crane(x + w - 0.5, y - 0.6, h + 1.6, i + 1);
  s += poly([D(0), C(0), C(h), D(h)], 'face-l', i);
  s += poly([B(0), C(0), C(h), B(h)], 'face-r', i);
  s += poly([A(h), B(h), C(h), D(h)], 'face-t', i);
  s += windows((u, z) => iso(x + u, y + d, z), w, h, i);
  s += windows((u, z) => iso(x + w, y + u, z), d, h, i);
  if (b.antenna) {
    const top = iso(x + w / 2, y + d / 2, h);
    const tip = iso(x + w / 2, y + d / 2, h + 1.2);
    s += line(top, tip, 'stroke', i);
    s += `<circle class="beacon" cx="${tip[0].toFixed(1)}" cy="${tip[1].toFixed(1)}" r="3"/>`;
  }
  return s;
}

// Grúa torre: mástil en celosía, pluma sobre la cubierta, contrapluma, cable y carga
function crane(cx, cy, top, i) {
  let s = '';
  const m0 = (z) => iso(cx, cy, z);
  const m1 = (z) => iso(cx + 0.3, cy, z);
  s += line(m0(0), m0(top), 'stroke', i) + line(m1(0), m1(top), 'stroke', i);
  for (let z = 0; z < top - 0.4; z += 0.6) s += line(m0(z), m1(z + 0.6), 'thin', i);
  const jibEnd = iso(cx - 3.2, cy, top);
  const counter = iso(cx + 1.3, cy, top);
  const peak = iso(cx + 0.15, cy, top + 0.8);
  s += line(counter, jibEnd, 'stroke', i);
  s += line(peak, jibEnd, 'thin', i) + line(peak, counter, 'thin', i);
  const hookX = cx - 2.4;
  const h0 = iso(hookX, cy, top);
  const h1 = iso(hookX, cy, top - 1);
  s += `<line class="cable" x1="${h0[0].toFixed(1)}" y1="${h0[1].toFixed(1)}" x2="${h1[0].toFixed(1)}" y2="${h1[1].toFixed(1)}"/>`;
  const L = (dx, dz) => iso(hookX + dx, cy, top - 1 - dz);
  s += `<g class="load">${poly([L(-0.3, 0), L(0.3, 0), L(0.3, 0.4), L(-0.3, 0.4)], 'face-load', i)}</g>`;
  return s;
}

// Rótulo centrado sobre el edificio con línea de referencia vertical hasta la cubierta
function label(b, i) {
  const a = iso(b.x + b.w / 2, b.y + b.d / 2, b.h + (b.antenna ? 1.2 : 0));
  const top = [a[0], a[1] - b.lift];
  // Ancho aproximado con el tamaño mayor (19 unidades en móvil, ver hero.css): así nunca se recorta
  const w = b.label.length * 12.2 + 8;
  // anchor: 'end' (el texto crece a la izquierda), 'start' (a la derecha) o centrado por defecto
  const shift = { end: 8, start: -8 }[b.anchor] || 0;
  const tx = top[0] + shift;
  const [l, r] = b.anchor === 'end' ? [tx - w, tx] : b.anchor === 'start' ? [tx, tx + w] : [tx - w / 2, tx + w / 2];
  grow(l, top[1] - 22);
  grow(r, top[1]);
  return `
    <g class="callout" style="--i:${i + 2}">
      <circle cx="${a[0].toFixed(1)}" cy="${a[1].toFixed(1)}" r="2.5"/>
      <line x1="${pt(a).replace(',', '" y1="')}" x2="${pt(top).replace(',', '" y2="')}"/>
      <text x="${tx.toFixed(1)}" y="${(top[1] - 6).toFixed(1)}" text-anchor="${b.anchor || 'middle'}">${b.label}</text>
    </g>`;
}

function ground() {
  let s = '';
  for (let k = -2; k <= 8; k++) s += `<line class="ground" x1="${pt(iso(-1, k)).replace(',', '" y1="')}" x2="${pt(iso(12, k)).replace(',', '" y2="')}"/>`;
  for (let k = -1; k <= 12; k++) s += `<line class="ground" x1="${pt(iso(k, -2)).replace(',', '" y1="')}" x2="${pt(iso(k, 8)).replace(',', '" y2="')}"/>`;
  return s;
}

export function cityDrawing() {
  box = [Infinity, Infinity, -Infinity, -Infinity];
  // De atrás hacia delante para que los volúmenes opacos se tapen bien
  const order = [...CITY].sort((a, b) => a.x + a.y + (a.w + a.d) / 2 - (b.x + b.y + (b.w + b.d) / 2));
  const body = order.map((b, i) => building(b, i * 2)).join('');
  const labels = CITY.map((b, i) => label(b, i * 2)).join('');
  // El suelo no amplía la caja: se recorta a los edificios con un margen
  const pad = 16;
  const [x0, y0, x1, y1] = [box[0] - pad, box[1] - pad, box[2] + pad, box[3] + pad * 2];
  return `
    <svg class="city" viewBox="${x0.toFixed(0)} ${y0.toFixed(0)} ${(x1 - x0).toFixed(0)} ${(y1 - y0).toFixed(0)}" role="img" aria-labelledby="city-title">
      <title id="city-title">Dibujo isométrico de mi trayectoria como una ciudad que crece de izquierda a derecha: SMR (2022), DAM (2024), AWS y la torre de Hiberus en el sector AECO (2026), todavía en obra con una grúa.</title>
      <defs><clipPath id="city-clip"><rect x="${x0.toFixed(0)}" y="${y0.toFixed(0)}" width="${(x1 - x0).toFixed(0)}" height="${(y1 - y0).toFixed(0)}"/></clipPath></defs>
      <g class="ground-grid" clip-path="url(#city-clip)">${ground()}</g>
      ${body}
      ${labels}
    </svg>`;
}
