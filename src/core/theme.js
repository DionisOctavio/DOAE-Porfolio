import { $, $$ } from '../shared/dom.js';

// Modo claro/oscuro. El tema inicial lo pone un script en <head> (sin parpadeo);
// aquí se gestiona el botón, se guarda la elección y se sincroniza <meta name="theme-color">.
const root = document.documentElement;

function apply(theme) {
  root.dataset.theme = theme;
  const dark = theme === 'dark';
  const btn = $('.theme-toggle');
  if (btn) {
    btn.setAttribute('aria-label', dark ? 'Cambiar a modo papel' : 'Cambiar a modo blueprint');
    btn.querySelector('i').className = `fa-solid ${dark ? 'fa-sun' : 'fa-moon'}`;
  }
  const bg = getComputedStyle(root).getPropertyValue('--bg').trim();
  $$('meta[name="theme-color"]').forEach((m) => m.setAttribute('content', bg));
}

export function initTheme() {
  apply(root.dataset.theme === 'dark' ? 'dark' : 'light');
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.theme-toggle')) return;
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', next); } catch { /* modo privado: no se guarda */ }
    apply(next);
  });
}
