import './hero.css';
import { img } from '../../shared/components.js';
import { PROFILE } from '../../shared/data/links.js';
import { HERO, CTAS, TITLE_BLOCK, MEASURES } from './data.js';
import { cityDrawing } from './drawing.js';

const cta = (c) => {
  const icon = c.icon ? `<i class="${c.icon}" aria-hidden="true"></i>` : '';
  const attrs = c.download ? ' download' : '';
  return `<a class="btn ${c.cls || ''}" href="${c.href}"${attrs}>${c.iconFirst ? icon : ''}${c.label}${c.iconFirst ? '' : icon}</a>`;
};

const cell = ([k, v]) => `<div class="tb-cell"><dt>${k}</dt><dd>${v}</dd></div>`;

const measure = (m) => `<li><span class="m-value">${m.value}</span><span class="m-label">${m.label}</span></li>`;

const heroHTML = () => `
  <div class="container hero-grid">
    <div class="hero-copy">
      <p class="sheet-label">Lámina 00 · Presentación · Esc 1:1</p>
      <h1 class="hero-title">
        <span class="hero-hello">${HERO.hello}</span>
        <span class="hero-name">Octavio<br>Álvarez<span class="caret" aria-hidden="true"></span></span>
      </h1>
      <p class="hero-role mono">${HERO.role}</p>
      <div class="dim hero-dim" aria-hidden="true">2022 → hoy</div>
      <p class="hero-lead">${HERO.lead}</p>
      <div class="hero-actions">${CTAS.map(cta).join('')}</div>
    </div>

    <div class="hero-drawing">
      ${cityDrawing()}
      <figure class="detail">
        ${img({ ...PROFILE.photo, alt: `Foto de ${PROFILE.name}` }, { cls: 'detail-photo', eager: true })}
        <figcaption><b>Det. A</b> · El autor</figcaption>
      </figure>
    </div>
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
        <span>Rev.</span><b>2026</b>
      </div>
    </div>
  </div>`;

export function mountHero(root) {
  root.innerHTML = heroHTML();
}
