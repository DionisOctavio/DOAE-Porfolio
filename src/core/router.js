import { $, $$ } from '../shared/dom.js';

// Pestañas: el portfolio (home, página única con láminas) y la página de cada proyecto.
// Primera = por defecto. Formato del hash: #pestaña o #pestaña/parámetro (p. ej. #proyecto/unnion).
// Un hash que no es pestaña pero sí un id de home → scroll a esa lámina.
const TABS = ['home', 'proyecto'];

// Hashes antiguos → lámina actual, para no romper enlaces ya compartidos («conoceme» era el juego retirado)
const ALIASES = { skills: 'stack', timeline: 'trayectoria', gallery: 'concursos', eventos: 'concursos', 'sobre-mi': 'trayectoria', conoceme: 'trayectoria' };

const BASE_TITLE = document.title;

function route() {
  let hash = decodeURIComponent(location.hash.slice(1)) || TABS[0];
  if (ALIASES[hash]) {
    hash = ALIASES[hash];
    history.replaceState(null, '', `#${hash}`);
  }
  const [base, param = ''] = hash.split('/');
  const tab = TABS.includes(base) ? base : TABS[0];
  for (const t of TABS) $(`#tab-${t}`).hidden = t !== tab;
  // Enlaces a pestañas (data-tab): marca la activa; los de lámina los gestiona core/scroll.js
  $$('a[data-tab]').forEach((a) => {
    if (a.dataset.tab === tab) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  if (tab !== TABS[0]) $$('.site-nav a:not([data-tab])').forEach((a) => a.removeAttribute('aria-current'));
  // Cada pestaña puede cambiar el título; al volver se restaura
  document.title = BASE_TITLE;
  document.dispatchEvent(new CustomEvent('tabchange', { detail: { tab, param } }));
  if (tab === TABS[0] && hash !== TABS[0]) document.getElementById(hash)?.scrollIntoView();
  else scrollTo(0, 0);
}

// Cada funcionalidad escucha `tabchange`; el router no conoce a las features
export function startRouter() {
  addEventListener('hashchange', route);
  route();
}
