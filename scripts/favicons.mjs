// Genera los favicons PNG a partir de public/favicon.svg (el logo vectorial del autor).
// Hacen falta para Safari y para el icono de la pantalla de inicio de iOS, que no usan favicons SVG.
// Uso: npm run favicons   (tras cambiar public/favicon.svg)
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';

const svg = await readFile('public/favicon.svg', 'utf8');
// Versión clara fija: en un PNG no hay prefers-color-scheme
const light = Buffer.from(svg.replace(/@media[^}]*\}\}/, ''));

// 32 px con fondo transparente para la pestaña
await sharp(light, { density: 72 }).resize(32, 32).png().toFile('public/favicon-32.png');

// 180 px para iOS: fondo blanco (iOS pinta de negro lo transparente) y margen para las esquinas redondeadas
const logo = await sharp(light, { density: 300 }).resize(132, 132).png().toBuffer();
await sharp({ create: { width: 180, height: 180, channels: 4, background: '#ffffff' } })
  .composite([{ input: logo, left: 24, top: 24 }])
  .png()
  .toFile('public/apple-touch-icon.png');

console.log('favicon-32.png y apple-touch-icon.png generados en public/');
