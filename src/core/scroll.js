import { $, $$, reduceMotion } from '../shared/dom.js';

// Timelines [data-progress]: --p (0–1) según el scroll y .lit en los hitos ya alcanzados
function updateProgress() {
  const mid = innerHeight * 0.6;
  for (const el of $$('[data-progress]')) {
    const r = el.getBoundingClientRect();
    if (!r.height) continue;
    const p = Math.min(1, Math.max(0, (mid - r.top) / r.height));
    el.style.setProperty('--p', p.toFixed(3));
    for (const item of el.children) item.classList.toggle('lit', item.getBoundingClientRect().top < mid);
  }
}

// Marca en la navegación la sección que se está leyendo
function initScrollSpy() {
  const links = $$('.site-nav a[href^="#"]');
  const byId = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
  const sections = [...byId.keys()].map((id) => document.getElementById(id)).filter(Boolean);
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        links.forEach((a) => a.removeAttribute('aria-current'));
        byId.get(e.target.id)?.setAttribute('aria-current', 'location');
      }
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  sections.forEach((s) => io.observe(s));
}

export function initScrollEffects() {
  const toTop = $('.to-top');
  const header = $('.site-header');
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      if (toTop) toTop.hidden = scrollY < innerHeight;
      header?.classList.toggle('scrolled', scrollY > 8);
      updateProgress();
      ticking = false;
    });
  };
  addEventListener('scroll', onScroll, { passive: true });
  document.addEventListener('tabchange', onScroll);
  onScroll();
  initScrollSpy();

  // Delegación global: [data-print] imprime y el botón «Volver arriba» sube
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-print]')) window.print();
    else if (e.target.closest('.to-top')) {
      scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
      $('#contenido')?.focus({ preventScroll: true });
    }
  });
}
