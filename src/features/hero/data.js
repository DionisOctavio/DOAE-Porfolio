// Presentación (lámina 00). Para cambiar textos, edita este archivo.
import { PROFILE } from '../../shared/data/links.js';

export const HERO = {
  hello: 'Hola, soy',
  role: `${PROFILE.role} · ${PROFILE.stackLine}`,
  lead:
    'Construyo software para el sector de la construcción (AECO) en Hiberus. Antes monté redes, resolví incidencias en soporte y me curtí en hackathons y retos de AWS. Graduado en DAM y en obra permanente: sigo aprendiendo cada semana.',
};

export const CTAS = [
  { label: 'Ver proyectos', href: '#proyectos', cls: 'btn-primary', icon: 'fa-solid fa-arrow-down' },
  { label: 'Conóceme', href: '#conoceme', cls: 'btn-play', icon: 'fa-solid fa-play', iconFirst: true },
  { label: 'CV (PDF)', href: PROFILE.cv, icon: 'fa-solid fa-download', download: true },
];

// Dibujo isométrico: cada edificio es una etapa. x/y en la planta, w/d huella, h altura (unidades de rejilla).
// label: rótulo con línea de referencia; side: lado del rótulo.
export const CITY = [
  // De izquierda a derecha en orden cronológico; cada etapa más alta que la anterior.
  // lift: largo de la línea de referencia del rótulo (px)
  { x: 0, y: 4.5, w: 1.8, d: 1.8, h: 1.4, label: 'SMR · 2022', lift: 34 },
  { x: 2.6, y: 2.9, w: 2, d: 2, h: 2.4, label: 'DAM · 2024', lift: 34, anchor: 'start' },
  { x: 5.2, y: 1.2, w: 2, d: 2, h: 3.2, label: 'AWS · Cloud', lift: 52, antenna: true },
  { x: 7.9, y: -1, w: 2.6, d: 2.6, h: 6, label: 'Hiberus · AECO · 2026', lift: 112, anchor: 'end', crane: true },
];

// Cajetín del plano: [rótulo, valor]
export const TITLE_BLOCK = [
  ['Proyecto', 'Portfolio · Octavio Álvarez'],
  ['Puesto', 'Junior Full-Stack .NET & Vue.js'],
  ['Empresa', 'Hiberus · sector AECO'],
  ['Formación', 'DAM · SMR'],
  ['Base', PROFILE.location],
  ['Estado', '<span class="state-dot" aria-hidden="true"></span>En obra · aprendiendo'],
];

// Mediciones (logros) en el cajetín
export const MEASURES = [
  { value: '2º', label: 'AWS JAM Aragón' },
  { value: 'Top 20', label: 'AWS JAM y GameDay · España' },
  { value: '2º', label: 'Hackathon Movilidad Sostenible' },
  { value: '10+', label: 'hackathons y eventos' },
];
