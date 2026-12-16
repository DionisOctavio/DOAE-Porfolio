import './hero.css';
import { img } from '../../shared/components.js';
import { PROFILE } from '../../shared/data/links.js';
import { HERO, CTAS, FLOORS, TITLE_BLOCK, MEASURES } from './data.js';

const cta = (c) => {
  const icon = c.icon ? `<i class="${c.icon}" aria-hidden="true"></i>` : '';
  const attrs = c.download ? ' download' : '';
  return `<a class="btn ${c.cls || ''}" href="${c.href}"${attrs}>${c.label}${icon}</a>`;
};

const cell = ([k, v]) => `<div class="tb-cell"><dt>${k}</dt><dd>${v}</dd></div>`;

const measure = (m) => `<li><span class="m-value">${m.value}</span><span class="m-label">${m.label}</span></li>`;

// Rótulo de cada planta: es texto real (lista ordenada), así la trayectoria se lee también sin WebGL
const floorLabel = (f, i) => `
  <li class="site-label${f.kind ? ` is-${f.kind}` : ''}" data-k="${i}">
    <span class="sl-year">${f.year}</span>
    <span class="sl-title"><span class="sl-long">${f.title}</span><span class="sl-short" aria-hidden="true">${f.short}</span></span>
  </li>`;

const heroHTML = () => `
  <div class="container hero-grid">
    <div class="hero-copy">
      <p class="sheet-label">Lámina 00 · Presentación</p>
      <h1 class="hero-title">
        <span class="hero-name">Octavio<br>Álvarez</span>
      </h1>
      <p class="hero-role mono">${HERO.role}</p>
      <div class="dim hero-dim" aria-hidden="true">2022 → hoy</div>
      <p class="hero-lead">${HERO.lead}</p>
      <div class="hero-actions">${CTAS.map(cta).join('')}</div>
    </div>

    <figure class="site" aria-label="Trayectoria representada como un edificio en construcción, de los cimientos a hoy">
      <div class="site-stage">
        <figure class="detail">
          ${img({ ...PROFILE.photo, alt: `Foto de ${PROFILE.name}` }, { cls: 'detail-photo', eager: true })}
          <figcaption><b>Det. A</b> · El autor</figcaption>
        </figure>
        <button class="site-replay" type="button" aria-label="Repetir la construcción" hidden>
          <i class="fa-solid fa-rotate-right" aria-hidden="true"></i>
        </button>
      </div>
      <ol class="site-labels" aria-label="Trayectoria, de los cimientos a hoy">${FLOORS.map(floorLabel).join('')}</ol>
    </figure>
  </div>

  <div class="container">
    <div class="title-block panel">
      <dl class="tb-grid">${TITLE_BLOCK.map(cell).join('')}</dl>
      <div class="tb-measures">
        <p class="tb-head">Mediciones</p>
        <ul>${MEASURES.map(measure).join('')}</ul>
      </div>
      <div class="tb-stamp" aria-hidden="true">
        <span>Hoja</span><b>00/06</b>
        <span>Rev.</span><b>${new Date().getFullYear()}</b>
      </div>
    </div>
  </div>`;

// Three.js pesa: se carga con import() solo si hay WebGL; si falla, los rótulos quedan como lista estática
function startSite(root) {
  const site = root.querySelector('.site');
  const probe = document.createElement('canvas');
  const gl = probe.getContext('webgl2') || probe.getContext('webgl');
  if (!gl) {
    site.classList.add('no-3d');
    return;
  }
  gl.getExtension('WEBGL_lose_context')?.loseContext();
  import('./site3d.js')
    .then(({ mountSite }) => mountSite(site, FLOORS))
    .catch(() => site.classList.add('no-3d'));
}

export function mountHero(root) {
  root.innerHTML = heroHTML();
  startSite(root);
}
