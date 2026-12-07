import { $ } from '../shared/dom.js';

// Menú desplegable en móvil: se cierra al elegir un enlace, con Escape o al hacer clic fuera
export function initNav() {
  const nav = $('#site-nav');
  const btn = $('.nav-toggle');
  if (!nav || !btn) return;

  const set = (open) => {
    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    btn.querySelector('i').className = `fa-solid ${open ? 'fa-xmark' : 'fa-bars'}`;
  };

  document.addEventListener('click', (e) => {
    if (e.target.closest('.nav-toggle')) set(!nav.classList.contains('open'));
    else if (nav.classList.contains('open') && (e.target.closest('#site-nav a') || !e.target.closest('#site-nav'))) set(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      set(false);
      btn.focus();
    }
  });
}
