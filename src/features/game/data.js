// «Conóceme»: datos del city builder. Cada hito es una etapa real de la trayectoria y desbloquea su ficha.
// Los textos de las fichas salen de shared/data (única fuente) siempre que existen allí.
import { JOBS, STUDIES } from '../../shared/data/career.js';
import { PROJECTS } from '../../shared/data/projects.js';

const job = (id) => JOBS.find((j) => j.id === id);
const study = (id) => STUDIES.find((s) => s.id === id);
const project = (id) => PROJECTS.find((p) => p.id === id);

// Recursos: clave → nombre, icono (Font Awesome) y color (variable de palette.css)
export const RESOURCES = {
  cafe: { name: 'Café', icon: 'fa-solid fa-mug-hot', color: '--px-coffee' },
  know: { name: 'Conocimiento', icon: 'fa-solid fa-book', color: '--px-know' },
  code: { name: 'Código', icon: 'fa-solid fa-code', color: '--px-code' },
  rep: { name: 'Reputación', icon: 'fa-solid fa-star', color: '--px-rep' },
};

export const START = { cafe: 20, know: 0, code: 0, rep: 0 };

// Eficiencia sin café: los edificios siguen funcionando, pero al 30 %
export const NO_COFFEE = 0.3;

// Aspecto de cada edificio (dibujado por código en sprites.js)
// w/h: huella en casillas · wall/roof: variables de color · roofType: flat | gable | dome | glass | plaza · glyph: icono pixel
export const LOOKS = {
  casa: { w: 2, h: 2, wall: '--px-wall-3', roof: '--px-roof-1', roofType: 'gable', glyph: 'house' },
  robotica: { w: 2, h: 2, wall: '--px-wall-5', roof: '--px-roof-3', roofType: 'flat', glyph: 'robot' },
  smr: { w: 2, h: 2, wall: '--px-wall-1', roof: '--px-roof-2', roofType: 'gable', glyph: 'plug' },
  dam: { w: 3, h: 2, wall: '--px-wall-4', roof: '--px-roof-4', roofType: 'flat', glyph: 'code' },
  outlaw: { w: 2, h: 2, wall: '--px-wall-2', roof: '--px-roof-5', roofType: 'gable', glyph: 'burger' },
  starglob: { w: 2, h: 2, wall: '--px-wall-1', roof: '--px-roof-6', roofType: 'flat', glyph: 'headset' },
  arena: { w: 3, h: 2, wall: '--px-wall-3', roof: '--px-roof-3', roofType: 'dome', glyph: 'trophy' },
  aws: { w: 2, h: 2, wall: '--px-wall-1', roof: '--px-roof-6', roofType: 'flat', glyph: 'cloud', sign: '--px-sign' },
  unnion: { w: 2, h: 2, wall: '--px-wall-4', roof: '--px-roof-4', roofType: 'plaza', glyph: 'heart' },
  hiberus: { w: 2, h: 3, wall: '--px-glass', roof: '--px-glass-dark', roofType: 'glass', glyph: 'H' },
  cafe: { w: 1, h: 1, wall: '--px-wall-6', roof: '--px-roof-1', roofType: 'awning', glyph: 'cup' },
};

// Hitos en orden cronológico: cada uno se desbloquea al construir el anterior.
// cost: recursos · prod / use: por segundo · boost: multiplicador global · card: ficha que se desbloquea
export const MILESTONES = [
  {
    id: 'robotica',
    name: 'Taller de robótica',
    cost: { cafe: 10 },
    prod: { know: 1 },
    use: { cafe: 0.3 },
    card: {
      period: 'Secundaria',
      title: 'El origen: robótica',
      text: 'Cursos de robótica en secundaria. Fue lo que me empujó a estudiar tecnología en serio.',
      link: '#trayectoria',
    },
  },
  {
    id: 'smr',
    name: 'Colegio Montessori · SMR',
    cost: { cafe: 20, know: 15 },
    prod: { know: 2 },
    use: { cafe: 0.5 },
    card: { period: study('smr').period, title: study('smr').title, text: study('smr').summary, link: '#trayectoria' },
  },
  {
    id: 'dam',
    name: 'Centro San Valero · DAM',
    cost: { cafe: 30, know: 50 },
    prod: { code: 2, know: 1 },
    use: { cafe: 0.8 },
    card: { period: study('dam').period, title: study('dam').title, text: study('dam').summary, link: '#trayectoria' },
  },
  {
    id: 'outlaw',
    name: 'Outlaw Grub',
    cost: { code: 50 },
    // Las hamburguesas también dan energía
    prod: { rep: 1, cafe: 1 },
    use: {},
    card: { period: project('outlaw-grub').period, title: 'Outlaw Grub · proyecto final de 1º', text: project('outlaw-grub').summary, link: '#proyectos' },
  },
  {
    id: 'starglob',
    name: 'Soporte STARGLOB · Embou',
    cost: { cafe: 30, code: 40 },
    prod: { rep: 1, know: 1 },
    use: { cafe: 0.5 },
    card: { period: job('starglob').period, title: job('starglob').role, text: job('starglob').summary, link: '#trayectoria' },
  },
  {
    id: 'arena',
    name: 'Arena de hackathons',
    cost: { cafe: 50, code: 80, rep: 15 },
    prod: { rep: 2, code: 1 },
    use: { cafe: 1 },
    card: {
      period: '2025 – 2026',
      title: 'Hackathons y concursos',
      text: '2º puesto en el Hackathon de Movilidad Sostenible (ZarPool), NASA Space Apps, Innovafest con UNARA, The Wave 2026 y los Training Days con GFT, Hiberus, DXC y NTT Data.',
      link: '#concursos',
    },
  },
  {
    id: 'aws',
    name: 'Centro de datos AWS',
    cost: { code: 120, know: 100 },
    prod: {},
    use: { cafe: 0.5 },
    boost: { code: 1.5, know: 1.5 },
    card: {
      period: '2025',
      title: 'La nube: AWS',
      text: '2º en el AWS JAM de Aragón y Top 20 de España en el AWS JAM y el AWS GameDay. Curso de servicios en la nube con AWS y despliegues reales con EC2, RDS, S3 y Route 53.',
      link: '#concursos',
    },
  },
  {
    id: 'unnion',
    name: 'Plaza UNNION',
    cost: { code: 160, rep: 50 },
    prod: { rep: 3 },
    use: {},
    card: { period: project('unnion').period, title: 'UNNION · TFG', text: project('unnion').summary, link: '#proyectos' },
  },
  {
    id: 'hiberus',
    name: 'Torre Hiberus · AECO',
    cost: { code: 250, rep: 120 },
    prod: { code: 4 },
    use: { cafe: 1 },
    card: { period: job('hiberus').period, title: job('hiberus').role, text: job('hiberus').summary, link: '#ahora' },
  },
];

// Herramientas siempre disponibles (cafetería: tras el primer hito)
export const TOOLS = [
  { id: 'road', name: 'Carretera', icon: 'fa-solid fa-road', cost: { cafe: 1 }, hint: 'Los edificios necesitan tocar una carretera para funcionar.' },
  { id: 'cafe', name: 'Cafetería', icon: 'fa-solid fa-mug-hot', cost: { know: 12 }, prod: { cafe: 2 }, use: {}, unlockAfter: 'robotica', hint: '+2 de café por segundo. El café mueve la ciudad.' },
  { id: 'tree', name: 'Árbol', icon: 'fa-solid fa-tree', cost: { cafe: 1 }, hint: 'Decoración. Una ciudad también necesita sombra.' },
  { id: 'bulldoze', name: 'Demoler', icon: 'fa-solid fa-trash-can', cost: {}, hint: 'Quita carreteras, árboles y cafeterías (sin devolver recursos).' },
];

// Casa inicial (ya construida): la base de operaciones
export const HOME = {
  id: 'casa',
  name: 'Casa · Zaragoza',
  prod: { cafe: 1 },
  use: {},
  card: {
    period: 'Hoy',
    title: 'Base de operaciones: Zaragoza',
    text: 'Desde aquí empieza todo. Construye mi trayectoria hito a hito: cada edificio desbloquea una ficha sobre mí.',
    link: '#inicio',
  },
};

export const FINAL = {
  title: 'Ciudad completada',
  text: 'Has construido mi trayectoria hasta hoy. La obra sigue: ¿construimos lo siguiente juntos?',
};

// ── Mapa ──────────────────────────────────────────────
export const MAP = { w: 24, h: 16 };

// El Ebro cruza la ciudad: fila base + desplazamiento por columna (2 casillas de ancho)
const RIVER_SHIFT = [0, 0, 0, 1, 1, 1, 1, 0, 0, -1, -1, 0, 0, 0, 1, 1, 0, 0, 0, 0, -1, -1, 0, 0];
export const isWater = (x, y) => {
  const r = 12 + RIVER_SHIFT[x];
  return y === r || y === r + 1;
};

// Partida nueva: la casa ya está construida junto a un tramo de calle
export const INITIAL = {
  buildings: [{ id: 'casa', x: 3, y: 5 }],
  roads: [[2, 7], [3, 7], [4, 7], [5, 7], [6, 7]],
  trees: [[1, 1], [2, 2], [5, 1], [9, 2], [14, 1], [19, 2], [22, 1], [1, 10], [21, 9], [7, 15], [17, 15]],
};

// «Ver la ciudad terminada»: una disposición válida con todos los hitos
const row = (y, x0, x1) => Array.from({ length: x1 - x0 + 1 }, (_, i) => [x0 + i, y]);
const col = (x, y0, y1) => Array.from({ length: y1 - y0 + 1 }, (_, i) => [x, y0 + i]);
export const FINISHED = {
  buildings: [
    { id: 'casa', x: 3, y: 5 },
    { id: 'robotica', x: 6, y: 5 },
    { id: 'smr', x: 9, y: 5 },
    { id: 'dam', x: 13, y: 5 },
    { id: 'outlaw', x: 17, y: 5 },
    { id: 'starglob', x: 20, y: 5 },
    { id: 'arena', x: 2, y: 8 },
    { id: 'aws', x: 6, y: 8 },
    { id: 'unnion', x: 9, y: 8 },
    { id: 'hiberus', x: 13, y: 9 },
    { id: 'cafe', x: 16, y: 8 },
    { id: 'cafe', x: 17, y: 8 },
    { id: 'cafe', x: 18, y: 8 },
  ],
  roads: [...row(7, 0, 23), ...col(12, 0, 6), ...col(12, 8, 15)],
  trees: [...INITIAL.trees, [20, 8], [22, 9], [16, 10], [18, 10], [6, 15], [2, 15], [9, 3], [15, 3], [20, 3]],
};
