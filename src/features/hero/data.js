// Presentación (lámina 00). Para cambiar textos, edita este archivo.
import { PROFILE } from '../../shared/data/links.js';
import { JOBS, STUDIES, ORIGIN } from '../../shared/data/career.js';

export const HERO = {
  role: `${PROFILE.role} · ${PROFILE.stackLine}`,
  lead:
    'Desarrollo software para el sector AECO (arquitectura, ingeniería, construcción y operación) en Hiberus, con C# .NET y Vue.js. Técnico Superior en DAM, con experiencia previa en soporte técnico y resultados en hackathons y competiciones de AWS de ámbito nacional.',
};

export const CTAS = [
  { label: 'Ver proyectos', href: '#proyectos', cls: 'btn-primary', icon: 'fa-solid fa-arrow-down' },
  { label: 'Trayectoria', href: '#trayectoria', icon: 'fa-solid fa-arrow-down' },
  { label: 'CV (PDF)', href: PROFILE.cv, icon: 'fa-solid fa-download', download: true },
];

// Obra 3D del héroe: un edificio que se levanta planta a planta, de los cimientos hacia arriba
// (orden cronológico por fecha de fin). La grúa coloca cada planta; la última («next») queda suspendida: sigue en obra.
// year y title se muestran en el rótulo; short es la versión para pantallas estrechas.
const job = (id) => JOBS.find((j) => j.id === id);
const study = (id) => STUDIES.find((s) => s.id === id);

export const FLOORS = [
  { kind: 'base', year: ORIGIN.period, title: 'Robótica · cimientos', short: 'Robótica' },
  { year: study('smr').period, title: `${study('smr').short} · Sistemas y Redes`, short: study('smr').short },
  { year: job('starglob').period.slice(-4), title: 'Soporte N1 · Embou', short: 'Embou N1' },
  { year: '2025', title: 'Hackathons y retos AWS', short: 'AWS' },
  // DAM va por su año de fin (2026): se termina después de Embou y AWS
  { year: study('dam').period, title: `${study('dam').short} · Desarrollo Multiplataforma`, short: study('dam').short },
  { kind: 'now', year: '2026', title: 'Full-Stack · Hiberus AECO', short: 'Hiberus' },
  { kind: 'next', year: 'En obra', title: 'Siguiente planta', short: 'Siguiente' },
];

// Cajetín del plano: [rótulo, valor]
export const TITLE_BLOCK = [
  ['Proyecto', 'Portfolio · Octavio Álvarez'],
  ['Puesto', 'Junior Full-Stack .NET & Vue.js'],
  ['Empresa', 'Hiberus · sector AECO'],
  ['Formación', 'DAM · SMR'],
  ['Base', PROFILE.location],
  ['Estado', '<span class="state-dot" aria-hidden="true"></span>En obra · formación continua'],
];

// Mediciones (logros) en el cajetín
export const MEASURES = [
  { value: '2º', label: 'AWS JAM Aragón' },
  { value: 'Top 20', label: 'AWS JAM y GameDay · España' },
  { value: '2º', label: 'Hackathon Movilidad Sostenible' },
  { value: '10+', label: 'hackathons y eventos' },
];
