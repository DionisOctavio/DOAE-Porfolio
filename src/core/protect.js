import { $$ } from '../shared/dom.js';

// Disuasión frente a la descarga casual de imágenes, vídeos y canvas.
// No es una barrera técnica real: la protección que vale como prueba son los metadatos y los avisos legales.
const MEDIA = 'img, video, canvas, picture, svg, .lightbox';

export function initProtection() {
  // Sin menú «Guardar imagen como…» ni pulsación larga en el móvil
  document.addEventListener('contextmenu', (e) => {
    if (e.target.closest?.(MEDIA)) e.preventDefault();
  });
  // Sin arrastrar la imagen al escritorio o a otra pestaña
  document.addEventListener('dragstart', (e) => {
    if (e.target.closest?.('img, video, canvas')) e.preventDefault();
  });
  // Los vídeos no ofrecen botón de descarga ni imagen en imagen
  const lockVideo = (v) => {
    v.setAttribute('controlslist', 'nodownload noremoteplayback');
    v.disablePictureInPicture = true;
    v.setAttribute('disablepictureinpicture', '');
  };
  $$('video').forEach(lockVideo);
  new MutationObserver((records) => {
    for (const r of records) for (const n of r.addedNodes) if (n.nodeType === 1) (n.matches('video') ? [n] : $$('video', n)).forEach(lockVideo);
  }).observe(document.body, { childList: true, subtree: true });
}
