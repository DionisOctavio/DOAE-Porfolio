// Bloques con los que se compone la página de cada proyecto (campo `page.blocks` en shared/data/projects.js).
// Para personalizar una página se combinan bloques; para un tipo nuevo, se añade aquí su plantilla.
import { img } from '../../shared/components.js';

const head = (n, title) => `
  <header class="pp-block-head">
    <span class="pp-block-n mono">${String(n).padStart(2, '0')}</span>
    <h2 class="pp-block-title">${title}</h2>
  </header>`;

const TYPES = {
  // Tarjetas con icono: funcionalidades, alcance, módulos…
  features: (b) => `
    <ul class="pp-features">
      ${b.items
        .map(
          (it) => `<li class="pp-feature">
            <i class="${it.icon}" aria-hidden="true"></i>
            <h3>${it.title}</h3>
            <p>${it.text}</p>
          </li>`,
        )
        .join('')}
    </ul>`,

  // Arquitectura: servicio → papel, como una leyenda de plano
  arch: (b) => `
    <dl class="pp-arch">
      ${b.items.map(([k, v]) => `<div><dt translate="no">${k}</dt><dd>${v}</dd></div>`).join('')}
    </dl>`,

  // Texto libre
  text: (b) => `<p class="pp-text">${b.text}</p>`,
};

export const block = (b, n) =>
  TYPES[b.type] ? `<section class="pp-block">${head(n, b.title)}${TYPES[b.type](b)}</section>` : '';

// Galería: el resto de imágenes (la portada ya está arriba), ampliables en el visor (core/lightbox.js)
export const gallery = (p, shots, n) => `
  <section class="pp-block">
    ${head(n, 'Planos y capturas')}
    <div class="pp-gallery">
      ${shots
        .map(
          (im, i) => `<figure class="pp-shot${im.h > im.w ? ' is-tall' : ''}">
            <button class="lb-btn" type="button" data-lb="pp-${p.id}" aria-label="Ampliar la imagen «${im.alt}»">${img(im)}</button>
            <figcaption class="mono">Fig. ${p.images.indexOf(im)} · ${im.alt}</figcaption>
          </figure>`,
        )
        .join('')}
    </div>
  </section>`;
