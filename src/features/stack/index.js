import './stack.css';
import { sheetHead } from '../../shared/components.js';
import { GROUPS } from './data.js';

const group = (g) => `
  <article class="legend panel reveal-item">
    <div class="legend-head">
      <span class="swatch hatch-${g.hatch}" aria-hidden="true"></span>
      <div>
        <p class="legend-code mono">${g.code}</p>
        <h3>${g.title}</h3>
      </div>
    </div>
    <ul class="legend-items">
      ${g.items.map((i) => `<li translate="no"><i class="${i.icon}" aria-hidden="true"></i>${i.name}</li>`).join('')}
    </ul>
  </article>`;

export function mountStack(root) {
  root.innerHTML = `
    <div class="container">
      ${sheetHead({
        id: 'stack',
        num: '05',
        label: 'Stack · Leyenda de materiales',
        title: 'Con qué construyo',
        lead: 'Lo que uso a diario en Hiberus y lo que he usado en proyectos, concursos y formación.',
      })}
      <div class="legends">${GROUPS.map(group).join('')}</div>
    </div>`;
}
