// Textos de autoría y reserva de derechos que se graban en cada imagen y modelo publicados.
// Si cambian, actualiza también el pie y las <meta> de index.html, y vuelve a ejecutar `npm run protect`.
export const AUTHOR = 'Dionis Octavio Álvarez Escorcia';
export const YEAR = 2026;
// Página donde se publican los derechos (pie con el aviso legal)
export const SITE = 'https://octavioalvarez.es/';
// Marca de agua: vacía por decisión de la autoría (las fotos son de concursos y ya son públicas).
// Para activarla, pon el texto, p. ej. '© Octavio Álvarez', y ejecuta `npm run protect`.
export const WATERMARK = '';
export const COPYRIGHT = `© ${YEAR} ${AUTHOR}. Todos los derechos reservados.`;
export const USAGE =
  'Prohibida la reproducción, distribución, comunicación pública o transformación de esta obra sin autorización escrita de su autoría. ' +
  'Queda prohibido usarla para entrenar, ajustar o alimentar sistemas de inteligencia artificial y para cualquier minería de textos y datos; ' +
  'la autoría se opone expresamente a estos usos conforme al art. 4.3 de la Directiva (UE) 2019/790.';
export const USAGE_EN =
  "All rights reserved. No reproduction, distribution or modification without the author's written permission. " +
  'Using this work to train, fine-tune or feed AI/ML systems, and any text and data mining, is prohibited; the author expressly opts out under Art. 4(3) Directive (EU) 2019/790.';

// EXIF solo admite ASCII
export const EXIF = {
  Artist: 'Dionis Octavio Alvarez Escorcia',
  // 72 ppp: resolución de pantalla (la protección real frente a la impresión es MAX_PX en protect-assets.mjs)
  XResolution: '72/1',
  YResolution: '72/1',
  ResolutionUnit: '2',
  Copyright: `(c) ${YEAR} Dionis Octavio Alvarez Escorcia. All rights reserved. No AI training or data mining.`,
};

// Vocabulario PLUS (IPTC): prohibida la minería de datos y el entrenamiento de IA, salvo la indexación de buscadores
export const DATA_MINING = 'http://ns.useplus.org/ldf/vocab/DMI-PROHIBITED-EXCEPTSEARCHENGINEINDEXING';
