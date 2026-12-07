import { $$, reduceMotion, isCalm } from '../shared/dom.js';

// Bloques que aparecen suavemente al entrar en pantalla. Añade aquí cualquier bloque nuevo.
const REVEAL = ['.section-head', '.reveal-item'];

export function initReveals() {
  const els = $$(REVEAL.join(', '));
  if (reduceMotion || isCalm() || !('IntersectionObserver' in window)) return;

  // Escalonado dentro de cada grupo (mismo padre): 60 ms entre hermanos, máximo 300 ms
  for (const el of els) {
    const i = [...el.parentElement.children].indexOf(el);
    el.style.setProperty('--d', `${Math.min(i * 60, 300)}ms`);
    el.classList.add('reveal');
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  );
  els.forEach((el) => io.observe(el));

  // Vídeos de fondo: solo se reproducen mientras son visibles
  const vio = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) target.play?.().catch(() => {});
      else target.pause?.();
    }
  });
  $$('video.bg-video').forEach((v) => vio.observe(v));
}
