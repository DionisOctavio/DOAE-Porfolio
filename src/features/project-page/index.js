// Página dedicada de cada proyecto (#proyecto/<id>). Se genera al abrirla, a partir de shared/data/projects.js.
import './project-page.css';
import { tags, img, extLink } from '../../shared/components.js';
import { PROJECTS, coverOf } from '../../shared/data/projects.js';
import { block, gallery } from './blocks.js';

const num = (i) => `P-${String(i + 1).padStart(2, '0')}`;
const link = (l) => extLink(l.href, `<i class="${l.icon}" aria-hidden="true"></i>${l.label}`, 'btn btn-sm');

function pageHTML(p, i) {
  const page = p.page || {};
  const c = coverOf(p);
  const blocks = (page.blocks || []).map((b, k) => block(b, k + 1));
  const shots = p.images.filter((im) => im !== c);
  if (shots.length) blocks.push(gallery(p, shots, blocks.length + 1));
  const prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  const facts = [
    ['Periodo', p.period],
    ['Encargo', p.role],
    ['Estado', p.status],
  ].filter(([, v]) => v);

  return `
    <header class="pp-hero sheet${page.tone === 'dark' ? ' theme-dark' : ''}">
      <div class="container pp-hero-grid">
        <div class="pp-intro">
          <a class="pp-back link-arrow" href="#proyecto-${p.id}"><i class="fa-solid fa-arrow-left" aria-hidden="true"></i>Volver a proyectos</a>
          <p class="sheet-label">Proyecto ${num(i)} de ${String(PROJECTS.length).padStart(2, '0')}</p>
          <h1 class="pp-title" tabindex="-1">${p.title}</h1>
          <p class="pp-sub">${p.subtitle}</p>
          ${facts.length ? `<dl class="pp-facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>` : ''}
          ${p.links.length ? `<div class="pp-links">${p.links.map(link).join('')}</div>` : ''}
        </div>
        <figure class="pp-cover">
          <button class="lb-btn" type="button" data-lb="pp-cover-${p.id}" aria-label="Ampliar la imagen «${c.alt}»">${img(c, { eager: true })}</button>
          <figcaption class="mono">Fig. ${p.images.indexOf(c)} · ${c.alt}</figcaption>
        </figure>
      </div>
    </header>

    <div class="sheet pp-body">
      <div class="container">
        <section class="pp-memo${p.tech.length ? '' : ' is-solo'}">
          <div>
            <p class="sheet-label">Memoria del proyecto</p>
            <p class="pp-lead">${p.summary}</p>
          </div>
          ${p.tech.length ? `<aside class="pp-materials panel"><h2 class="pp-mat-title mono">Materiales</h2>${tags(p.tech)}</aside>` : ''}
        </section>
        ${blocks.join('')}
      </div>
    </div>

    <nav class="sheet sheet-alt pp-nav" aria-label="Otros proyectos">
      <div class="container pp-nav-grid">
        <a class="pp-nav-link" href="#proyecto/${prev.id}"><span class="mono"><i class="fa-solid fa-arrow-left" aria-hidden="true"></i> Anterior</span><strong>${prev.title}</strong></a>
        <a class="pp-nav-all link-arrow" href="#proyectos">Todos los proyectos</a>
        <a class="pp-nav-link is-next" href="#proyecto/${next.id}"><span class="mono">Siguiente <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></span><strong>${next.title}</strong></a>
      </div>
    </nav>`;
}

const notFound = () => `
  <div class="sheet"><div class="container">
    <p class="sheet-label">Proyecto no encontrado</p>
    <h1 class="pp-title" tabindex="-1">Este plano no existe</h1>
    <p class="pp-sub">Puede que el enlace sea antiguo.</p>
    <p><a class="btn btn-primary" href="#proyectos">Ver todos los proyectos</a></p>
  </div></div>`;

export function mountProjectPage(root) {
  document.addEventListener('tabchange', (e) => {
    if (e.detail.tab !== 'proyecto') return;
    const i = PROJECTS.findIndex((p) => p.id === e.detail.param);
    root.innerHTML = i < 0 ? notFound() : pageHTML(PROJECTS[i], i);
    if (i >= 0) document.title = `${PROJECTS[i].title} · ${document.title}`;
    // El foco va al título para que lectores de pantalla y teclado empiecen en la página nueva
    root.querySelector('.pp-title')?.focus({ preventScroll: true });
  });
}
