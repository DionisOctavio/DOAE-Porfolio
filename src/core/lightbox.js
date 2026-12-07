import { $$ } from '../shared/dom.js';

// Visor de imágenes para [data-lb="grupo"] (un <button> que contiene la <img>, o la propia <img>):
// recorre el grupo con flechas, Escape cierra y devuelve el foco al elemento que lo abrió.
let box, img, group = [], index = 0, opener = null;

const imageOf = (el) => (el.tagName === 'IMG' ? el : el.querySelector('img'));

function build() {
  box = document.createElement('div');
  box.className = 'lightbox';
  box.hidden = true;
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', 'Visor de imágenes');
  box.innerHTML = `
    <button class="lb-close" type="button" aria-label="Cerrar">&times;</button>
    <button class="lb-prev" type="button" aria-label="Anterior">&#8249;</button>
    <img alt="">
    <button class="lb-next" type="button" aria-label="Siguiente">&#8250;</button>`;
  img = box.querySelector('img');
  document.body.append(box);
}

function show(i) {
  index = (i + group.length) % group.length;
  const src = imageOf(group[index]);
  img.src = src.currentSrc || src.src;
  img.alt = src.alt;
  const many = group.length > 1;
  box.querySelector('.lb-prev').hidden = !many;
  box.querySelector('.lb-next').hidden = !many;
}

function open(el) {
  opener = el;
  group = $$(`[data-lb="${el.dataset.lb}"]`);
  show(group.indexOf(el));
  box.hidden = false;
  box.querySelector('.lb-close').focus();
}

function close() {
  box.hidden = true;
  img.src = '';
  opener?.focus?.();
}

export function initLightbox() {
  build();
  document.addEventListener('click', (e) => {
    const t = e.target;
    if (!box.hidden) {
      if (t.closest('.lb-close') || t === box) close();
      else if (t.closest('.lb-prev')) show(index - 1);
      else if (t.closest('.lb-next')) show(index + 1);
      return;
    }
    const lb = t.closest('[data-lb]');
    if (lb) {
      e.preventDefault();
      open(lb);
    }
  });
  document.addEventListener('keydown', (e) => {
    if (box.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(index - 1);
    else if (e.key === 'ArrowRight') show(index + 1);
  });
}
