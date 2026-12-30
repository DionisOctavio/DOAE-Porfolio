import './now.css';
import { sheetHead, list, tags } from '../../shared/components.js';
import { JOBS } from '../../shared/data/career.js';
import { AECO, PHASES, WHY } from './data.js';

// Puesto actual o, si no hay, el más reciente
const job = JOBS.find((j) => j.current) || JOBS[0];

const phase = (p, i) => `
  <li class="phase reveal-item">
    <span class="phase-letter" aria-hidden="true">${p.letter}</span>
    <i class="${p.icon}" aria-hidden="true"></i>
    <span class="phase-name">${p.name}</span>
    <span class="phase-desc">${p.desc}</span>
    ${i < PHASES.length - 1 ? '<span class="phase-arrow" aria-hidden="true">→</span>' : ''}
  </li>`;

export function mountNow(root) {
  root.innerHTML = `
    <div class="container">
      ${sheetHead({ id: 'ahora', num: '01', label: AECO.label, title: AECO.title, lead: AECO.lead })}
      <div class="now-grid">
        <article class="job-card panel reveal-item">
          <p class="job-state">${job.current ? '<span class="live-dot" aria-hidden="true"></span>Puesto actual' : 'Último puesto'} · ${job.period}</p>
          <h3 class="job-role">${job.role}</h3>
          <p class="job-company mono">${job.company}</p>
          <p class="job-sector">${job.sector}</p>
          <p class="job-summary">${job.summary}</p>
          ${job.points ? list(job.points, 'job-points') : ''}
          ${tags(job.tech)}
        </article>

        <div class="aeco">
          <ol class="phases">${PHASES.map(phase).join('')}</ol>
          <blockquote class="why reveal-item">
            <p>${WHY.text}</p>
          </blockquote>
        </div>
      </div>
    </div>`;
}
