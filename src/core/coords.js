import { $ } from '../shared/dom.js';

// Lectura de coordenadas del cursor en la cabecera, como en un programa de CAD (decorativo).
export function initCoords() {
  const x = $('.coords .cx');
  const y = $('.coords .cy');
  if (!x || !matchMedia('(pointer: fine)').matches) return;
  const pad = (n) => String(Math.max(0, Math.round(n))).padStart(4, '0');
  let frame = 0;
  addEventListener('pointermove', (e) => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      x.textContent = pad(e.pageX);
      y.textContent = pad(e.pageY);
      frame = 0;
    });
  }, { passive: true });
}
