import './projects.css';
import { sheetHead, tags, img, extLink } from '../../shared/components.js';
import { PROJECTS, coverOf } from '../../shared/data/projects.js';

const link = (l) => extLink(l.href, `<i class="${l.icon}" aria-hidden="true"></i>${l.label}`, 'btn btn-sm');
const num = (i) => `P-${String(i + 1).padStart(2, '0')}`;

// Lado de imagen: solo la portada, como una figura del plano. El resto de imágenes vive en la página del proyecto.
const cover = (p, i) => {
  const c = coverOf(p);
  const more = p.images.length > 1 ? `<span class="pj-count"><i class="fa-regular fa-images" aria-hidden="true"></i>${p.images.length}</span>` : '';
  return `
    <a class="pj-cover" href="#proyecto/${p.id}" tabindex="-1" aria-hidden="true">
      <span class="pj-frame">${img(c)}${more}</span>
      <span class="pj-fig mono">Fig. ${num(i)} · ${p.title}<span class="pj-open">Ver proyecto <i class="fa-solid fa-arrow-right"></i></span></span>
    </a>`;
};

const card = (p, i) => `
  <article class="pj panel reveal-item${i % 2 ? ' pj-flip' : ''}" id="proyecto-${p.id}">
    ${cover(p, i)}
    <div class="pj-body">
      <p class="pj-num mono">${num(i)}${p.status ? ` · ${p.status}` : ''}</p>
      <h3 class="pj-title"><a href="#proyecto/${p.id}">${p.title}</a></h3>
      <p class="pj-sub">${p.subtitle}</p>
      <dl class="pj-block">
        ${p.period ? `<div><dt>Periodo</dt><dd>${p.period}</dd></div>` : ''}
        <div><dt>Encargo</dt><dd>${p.role}</dd></div>
      </dl>
      <p class="pj-summary">${p.summary}</p>
      ${tags(p.tech)}
      <div class="pj-links">
        <a class="btn btn-primary btn-sm" href="#proyecto/${p.id}">Ver proyecto <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
        ${p.links.map(link).join('')}
      </div>
    </div>
  </article>`;

export function mountProjects(root) {
  root.innerHTML = `
    <div class="container">
      ${sheetHead({
        id: 'proyectos',
        num: '03',
        label: 'Proyectos · Obra ejecutada',
        title: 'Lo que he construido',
        lead: 'Proyectos completos, del modelo de datos al despliegue en producción.',
      })}
      <div class="projects">${PROJECTS.map(card).join('')}</div>
    </div>`;
}
