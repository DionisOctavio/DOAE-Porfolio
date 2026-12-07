// Fragmentos HTML reutilizables: funciones que devuelven strings.
// Solo reciben datos propios (data.js / shared/data); nunca contenido externo sin escapar.

// Cabecera de lámina: número en contorno + rótulo técnico + título (con id para aria-labelledby)
export const sheetHead = ({ id, num, label, title, lead = '' }) => `
  <header class="sheet-head">
    <span class="sheet-num" aria-hidden="true">${num}</span>
    <span class="sheet-label">Lámina ${num} · ${label}</span>
    <h2 class="sheet-title" id="${id}-title">${title}</h2>
    ${lead ? `<p class="sheet-lead">${lead}</p>` : ''}
  </header>`;

// Enlace externo que se abre en otra pestaña
export const extLink = (href, text, cls = '') =>
  `<a${cls ? ` class="${cls}"` : ''} href="${href}" target="_blank" rel="noreferrer">${text}</a>`;

export const list = (items, cls = '') => `<ul${cls ? ` class="${cls}"` : ''}>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;

export const tags = (items) => `<ul class="tags" aria-label="Tecnologías">${items.map((t) => `<li class="tag" translate="no">${t}</li>`).join('')}</ul>`;

// Imagen con dimensiones (sin saltos de maquetación) y carga diferida salvo que se pida prioridad
export const img = ({ src, w, h, alt = '' }, { cls = '', eager = false } = {}) =>
  `<img src="${src}" width="${w}" height="${h}" alt="${alt}"${cls ? ` class="${cls}"` : ''} ${eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>`;
