import './contests.css';
import { sheetHead, img } from '../../shared/components.js';
import { CONTESTS } from '../../shared/data/contests.js';
import { initDialog, dialogHTML } from './dialog.js';

// Sin fotos: plano vacío con icono (p. ej. The Wave 2026)
const cover = (c) =>
  c.images.length
    ? img(c.images[0])
    : '<span class="ct-empty" aria-hidden="true"><i class="fa-solid fa-flag-checkered"></i><span class="mono">Sin imágenes</span></span>';

// data-i: índice en CONTESTS, para que la ficha lea los datos sin duplicarlos en atributos
const card = (c, i) => `
  <li class="reveal-item">
    <button class="ct-card" type="button" data-i="${i}" aria-haspopup="dialog">
      <span class="ct-media">${cover(c)}</span>
      ${c.place ? `<span class="stamp">${c.place}</span>` : ''}
      <span class="ct-body">
        <span class="ct-date mono">${c.date}${c.images.length > 1 ? ` · ${c.images.length} fotos` : ''}</span>
        <span class="ct-title">${c.title}</span>
        <span class="ct-org">${c.org}</span>
      </span>
    </button>
  </li>`;

export function mountContests(root) {
  root.innerHTML = `
    <div class="container">
      ${sheetHead({
        id: 'concursos',
        num: '04',
        label: 'Concursos · Registro de hitos',
        title: 'Hackathons y retos',
        lead: 'Competiciones en equipo, con plazos cortos y defensa ante jurado, y visitas a empresas que han marcado mi carrera.',
      })}
      <ul class="contests">${CONTESTS.map(card).join('')}</ul>
    </div>`;
  document.body.insertAdjacentHTML('beforeend', dialogHTML());
  initDialog(root);
}
