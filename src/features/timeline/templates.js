import { sheetHead, tags } from '../../shared/components.js';
import { JOBS, STUDIES, EXTRA } from '../../shared/data/career.js';
import { ABOUT, ORIGIN, SPECS } from './data.js';

const entry = (e, kind) => `
  <li class="t-item reveal-item${e.current ? ' is-now' : ''}">
    <p class="t-meta"><span class="t-kind">${kind}</span><span class="t-period">${e.period}</span></p>
    <h3 class="t-title">${e.role || e.title}</h3>
    <p class="t-place">${e.company || e.school || e.place}</p>
    <p class="t-desc">${e.summary}</p>
    ${e.tech ? tags(e.tech) : ''}
  </li>`;

const spec = ([title, icon, points]) => `
  <div class="spec">
    <h4><i class="${icon}" aria-hidden="true"></i>${title}</h4>
    <ul>${points.map((p) => `<li>${p}</li>`).join('')}</ul>
  </div>`;

export const timelineHTML = () => `
  <div class="container">
    ${sheetHead({
      id: 'trayectoria',
      num: '02',
      label: 'Trayectoria · Sección constructiva',
      title: 'De montar redes a escribir software',
      lead: 'Experiencia y formación, de lo más reciente a los cimientos.',
    })}
    <div class="career-grid">
      <ol class="timeline" data-progress>
        ${JOBS.map((j) => entry(j, 'Experiencia')).join('')}
        ${STUDIES.map((s) => entry(s, 'Formación')).join('')}
        ${entry(ORIGIN, 'Cimientos')}
      </ol>

      <aside class="about panel reveal-item" aria-labelledby="about-title">
        <h3 id="about-title" class="about-title">Sobre mí</h3>
        ${ABOUT.map((p) => `<p>${p}</p>`).join('')}
        <p class="about-sub mono">Especificaciones del autor</p>
        <div class="specs">${SPECS.map(spec).join('')}</div>
        <p class="about-sub mono">Además</p>
        <ul class="extra">${EXTRA.map((x) => `<li>${x}</li>`).join('')}</ul>
      </aside>
    </div>
  </div>`;
