import './styles/base.css';
import { startRouter } from './core/router.js';
import { initLightbox } from './core/lightbox.js';
import { initReveals } from './core/reveal.js';
import { initScrollEffects } from './core/scroll.js';
import { initProtection } from './core/protect.js';
import { initTheme } from './core/theme.js';
import { initNav } from './core/nav.js';
import { initCoords } from './core/coords.js';
import { mountHero } from './features/hero/index.js';
import { mountNow } from './features/now/index.js';
import { mountTimeline } from './features/timeline/index.js';
import { mountProjects } from './features/projects/index.js';
import { mountContests } from './features/contests/index.js';
import { mountStack } from './features/stack/index.js';
import { mountContact } from './features/contact/index.js';
import { mountProjectPage } from './features/project-page/index.js';
import { mountGame } from './features/game/index.js';

const $ = (s) => document.querySelector(s);

// 1) Se genera el HTML de cada lámina y de la pestaña del juego
mountHero($('#inicio'));
mountNow($('#ahora'));
mountTimeline($('#trayectoria'));
mountProjects($('#proyectos'));
mountContests($('#concursos'));
mountStack($('#stack'));
mountContact($('#contacto'));
mountProjectPage($('.project-page'));
mountGame($('.game-page'));
// 2) Después el core, que busca elementos en el DOM ya generado
initTheme();
initNav();
initCoords();
initLightbox();
startRouter();
initReveals();
initScrollEffects();
initProtection();

// Año actual en el pie (el aviso legal conserva el año de los derechos)
$('#y').textContent = new Date().getFullYear();
