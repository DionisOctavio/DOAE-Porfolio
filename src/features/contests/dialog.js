import { $, $$ } from '../../shared/dom.js';
import { CONTESTS } from '../../shared/data/contests.js';

// Ficha de concurso en un <dialog> nativo: atrapa el foco, Escape cierra y el foco vuelve a la tarjeta.
// Si hay varias fotos, las miniaturas cambian la imagen principal.
export const dialogHTML = () => `
  <dialog class="ct-dialog" aria-labelledby="cd-title">
    <div class="cd-inner">
      <button class="icon-btn cd-close" type="button" aria-label="Cerrar">
        <i class="fa-solid fa-xmark" aria-hidden="true"></i>
      </button>
      <div class="cd-media">
        <div class="cd-main"><img alt="" width="16" height="10"></div>
        <div class="cd-thumbs"></div>
      </div>
      <div class="cd-body">
        <p class="cd-meta mono"></p>
        <h3 id="cd-title" class="cd-title"></h3>
        <p class="cd-place stamp"></p>
        <p class="cd-desc"></p>
        <ul class="tags cd-tech" aria-label="Tecnologías"></ul>
        <div class="cd-links">
          <a class="btn btn-sm cd-web" target="_blank" rel="noreferrer">
            <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>Ver web
          </a>
          <a class="btn btn-sm cd-link" target="_blank" rel="noreferrer">
            <i class="fa-brands fa-linkedin" aria-hidden="true"></i>Ver publicación
          </a>
        </div>
      </div>
    </div>
  </dialog>`;

export function initDialog(root) {
  const dlg = $('.ct-dialog');
  const main = $('.cd-main img', dlg);
  const thumbs = $('.cd-thumbs', dlg);
  const link = $('.cd-link', dlg);
  const web = $('.cd-web', dlg);
  let current = null;

  const showImage = (k) => {
    const im = current.images[k];
    main.src = im.src;
    main.alt = im.alt;
    main.width = im.w;
    main.height = im.h;
    $$('button', thumbs).forEach((b, j) => b.setAttribute('aria-pressed', String(j === k)));
  };

  const open = (i) => {
    current = CONTESTS[i];
    const c = current;
    $('.cd-media', dlg).hidden = !c.images.length;
    thumbs.innerHTML =
      c.images.length > 1
        ? c.images.map((im, k) => `<button type="button" data-k="${k}" aria-label="Ver la foto ${k + 1}, «${im.alt}»"><img src="${im.src}" alt="" width="${im.w}" height="${im.h}" loading="lazy"></button>`).join('')
        : '';
    if (c.images.length) showImage(0);
    $('.cd-meta', dlg).textContent = `${c.date} · ${c.org}`;
    $('.cd-title', dlg).textContent = c.title;
    const place = $('.cd-place', dlg);
    place.hidden = !c.place;
    place.textContent = c.place || '';
    $('.cd-desc', dlg).innerHTML = c.desc;
    $('.cd-tech', dlg).innerHTML = c.tech.map((t) => `<li class="tag">${t}</li>`).join('');
    link.hidden = !c.link;
    if (c.link) link.href = c.link;
    web.hidden = !c.web;
    if (c.web) web.href = c.web;
    $('.cd-links', dlg).hidden = !c.link && !c.web;
    dlg.showModal();
  };

  root.addEventListener('click', (e) => {
    const card = e.target.closest('.ct-card');
    if (card) open(card.dataset.i);
  });
  dlg.addEventListener('click', (e) => {
    const th = e.target.closest('.cd-thumbs button');
    if (th) showImage(Number(th.dataset.k));
    else if (e.target === dlg || e.target.closest('.cd-close')) dlg.close();
  });
}
