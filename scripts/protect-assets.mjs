// Protege las imágenes y modelos 3D que se publican.
//   originales/img/**     → public/img/**.webp  WebP calidad 92 + (si WATERMARK tiene texto) marca de agua ligera en la esquina + metadatos EXIF/XMP
//   originales/models/**  → public/models/**    `asset.copyright` y `asset.extras` del glTF (sin recomprimir la geometría)
// Las imágenes de OTRAS autorías (archivos `ref-*`) se copian sin marca ni metadatos.
// Los originales nunca se publican. Uso: npm run protect   (regenera todo; se puede repetir sin acumular marcas)
import sharp from 'sharp';
import { readdir, mkdir, copyFile, stat, readFile, writeFile, unlink } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, dirname, extname, relative, basename } from 'node:path';
import { AUTHOR, WATERMARK, COPYRIGHT, USAGE, USAGE_EN, EXIF, DATA_MINING, SITE } from './rights.mjs';

const SRC = 'originales';
const OUT = 'public';
const STILL = new Set(['.jpg', '.jpeg', '.png', '.webp']);
// Obra ajena: nunca se marca como propia
const THIRD_PARTY = /^ref-/;
// WebP a calidad 92: sin diferencia apreciable (PSNR ≥ 43 dB) y ~10 veces menos peso que PNG
const WEBP = { quality: 92, smartSubsample: true, alphaQuality: 100, effort: 5 };
// Lado largo máximo publicado: 1500 px a 300 ppp son ~12,7 cm (protege frente a la impresión). No se amplía nada.
const MAX_PX = 1500;

// Ruta publicada: las imágenes fijas propias salen siempre como .webp; lo demás conserva su extensión
const outPath = (src) => {
  const rel = relative(SRC, src);
  const ext = extname(src).toLowerCase();
  return join(OUT, STILL.has(ext) && !THIRD_PARTY.test(basename(src)) ? rel.slice(0, -extname(rel).length) + '.webp' : rel);
};

const xml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const XMP = `<x:xmpmeta xmlns:x="adobe:ns:meta/">
 <rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
  <rdf:Description rdf:about=""
    xmlns:dc="http://purl.org/dc/elements/1.1/"
    xmlns:xmpRights="http://ns.adobe.com/xap/1.0/rights/"
    xmlns:photoshop="http://ns.adobe.com/photoshop/1.0/"
    xmlns:plus="http://ns.useplus.org/ldf/xmp/1.0/"
    xmpRights:Marked="True"
    xmpRights:WebStatement="${SITE}"
    photoshop:Credit="${xml(AUTHOR)}"
    photoshop:Source="${xml(AUTHOR)}"
    plus:DataMining="${DATA_MINING}">
   <dc:creator><rdf:Seq><rdf:li>${xml(AUTHOR)}</rdf:li></rdf:Seq></dc:creator>
   <dc:rights><rdf:Alt><rdf:li xml:lang="x-default">${xml(COPYRIGHT)}</rdf:li></rdf:Alt></dc:rights>
   <xmpRights:Owner><rdf:Bag><rdf:li>${xml(AUTHOR)}</rdf:li></rdf:Bag></xmpRights:Owner>
   <xmpRights:UsageTerms><rdf:Alt>
    <rdf:li xml:lang="x-default">${xml(USAGE)}</rdf:li>
    <rdf:li xml:lang="es">${xml(USAGE)}</rdf:li>
    <rdf:li xml:lang="en">${xml(USAGE_EN)}</rdf:li>
   </rdf:Alt></xmpRights:UsageTerms>
   <plus:OtherConstraints><rdf:Alt><rdf:li xml:lang="x-default">${xml(USAGE_EN)}</rdf:li></rdf:Alt></plus:OtherConstraints>
  </rdf:Description>
 </rdf:RDF>
</x:xmpmeta>`;

// Marca de agua: texto pequeño en la esquina inferior derecha, casi transparente (se nota solo si se busca)
function watermark(w, h) {
  const size = Math.max(11, Math.round(Math.min(w, h) * 0.022));
  const pad = Math.round(size * 0.9);
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
  <text x="${w - pad}" y="${h - pad}" text-anchor="end" font-family="Arial, Helvetica, sans-serif" font-size="${size}"
    fill="#ffffff" fill-opacity="0.24" stroke="#000000" stroke-opacity="0.10" stroke-width="${(size / 28).toFixed(2)}">${xml(WATERMARK)}</text>
</svg>`);
}

async function* walk(dir) {
  if (!existsSync(dir)) return;
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else yield p;
  }
}

async function protectImage(src, dst) {
  const ext = extname(src).toLowerCase();
  if (THIRD_PARTY.test(basename(src))) {
    await copyFile(src, dst);
    return 'ajena';
  }
  if (!STILL.has(ext)) {
    // GIF animados y vídeos: se copian tal cual
    await copyFile(src, dst);
    return 'copiado';
  }
  // 1) reducir (en píxeles en bruto, sin pérdida intermedia)  2) marca de agua proporcional al tamaño final (si hay texto)
  const { data, info } = await sharp(src, { autoOrient: true })
    .resize({ width: MAX_PX, height: MAX_PX, fit: 'inside', withoutEnlargement: true })
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width: w, height: h, channels } = info;
  let img = sharp(data, { raw: { width: w, height: h, channels } });
  if (WATERMARK) img = img.composite([{ input: watermark(w, h), top: 0, left: 0 }]);
  await img.webp(WEBP).withExif({ IFD0: EXIF }).withXmp(XMP).toFile(dst);
  return WATERMARK ? 'marcado' : 'protegido';
}

// Borra de public/img lo que se va a regenerar (incluidas versiones PNG/JPG anteriores con el mismo nombre).
// Lo que no tenga original en originales/ NO se borra: se avisa para no perder nada.
async function cleanImages() {
  const expected = new Set();
  for await (const src of walk(join(SRC, 'img'))) expected.add(outPath(src));
  const stems = new Set([...expected].map((p) => p.slice(0, -extname(p).length)));
  for await (const p of walk(join(OUT, 'img'))) {
    if (expected.has(p) || stems.has(p.slice(0, -extname(p).length))) await unlink(p);
  }
}

async function protectImages() {
  let n = 0;
  await cleanImages();
  for await (const src of walk(join(SRC, 'img'))) {
    const dst = outPath(src);
    await mkdir(dirname(dst), { recursive: true });
    const what = await protectImage(src, dst);
    const kb = ((await stat(dst)).size / 1024).toFixed(0);
    console.log(`${what.padEnd(9)} ${dst} (${kb} KB)`);
    n++;
  }
  return n;
}

// Reescribe solo el bloque JSON del .glb: la geometría (comprimida con meshopt) queda intacta
function patchGlb(buf) {
  if (buf.readUInt32LE(0) !== 0x46546c67) throw new Error('no es un GLB');
  const jsonLen = buf.readUInt32LE(12);
  const json = JSON.parse(buf.subarray(20, 20 + jsonLen).toString('utf8'));
  const rest = buf.subarray(20 + jsonLen);
  json.asset.copyright = `${COPYRIGHT} ${USAGE_EN}`;
  json.asset.extras = { ...(json.asset.extras || {}), author: AUTHOR, rights: USAGE, dataMining: DATA_MINING };
  let text = Buffer.from(JSON.stringify(json), 'utf8');
  const pad = (4 - (text.length % 4)) % 4;
  text = Buffer.concat([text, Buffer.alloc(pad, 0x20)]);
  const head = Buffer.alloc(20);
  head.writeUInt32LE(0x46546c67, 0);
  head.writeUInt32LE(2, 4);
  head.writeUInt32LE(20 + text.length + rest.length, 8);
  head.writeUInt32LE(text.length, 12);
  head.writeUInt32LE(0x4e4f534a, 16);
  return Buffer.concat([head, text, rest]);
}

async function protectModels() {
  let n = 0;
  for await (const src of walk(join(SRC, 'models'))) {
    if (extname(src).toLowerCase() !== '.glb') continue;
    const dst = join(OUT, relative(SRC, src));
    await mkdir(dirname(dst), { recursive: true });
    await writeFile(dst, patchGlb(await readFile(src)));
    console.log(`modelo    ${dst} (${((await stat(dst)).size / 1024).toFixed(0)} KB)`);
    n++;
  }
  return n;
}

// Avisa de archivos publicados que no salen de originales/ (se habrían añadido sin proteger)
async function checkStray() {
  for (const kind of ['img', 'models']) {
    for await (const p of walk(join(OUT, kind))) {
      const rel = relative(OUT, p);
      const stem = join(SRC, rel.slice(0, -extname(rel).length));
      const hasSource = existsSync(join(SRC, rel)) || [...STILL].some((e) => existsSync(stem + e));
      if (!hasSource) console.warn(`⚠ Sin original protegido: ${p} → muévelo a ${SRC}/${rel}`);
    }
  }
}

const imgs = await protectImages();
const models = await protectModels();
await checkStray();
console.log(`Listo: ${imgs} imágenes y ${models} modelos protegidos.`);
