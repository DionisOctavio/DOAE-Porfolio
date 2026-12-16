// Experiencia y formación (fuente: CV de 2026). Se usan en «Ahora», «Trayectoria» y en la obra 3D del héroe.

export const JOBS = [
  {
    id: 'hiberus',
    role: 'Junior Full Stack .NET & Vue.js Developer',
    company: 'Hiberus IT Development Services',
    period: 'Mar 2026 – Dic 2026',
    sector: 'AECO · software para el sector de la construcción',
    summary:
      'Desarrollo colaborativo en C# .NET y Telerik de funcionalidades y resolución de bugs para software del sector construcción. Integrado en equipos ágiles con SCRUM y participación activa en el ciclo de QA.',
    tech: ['C#', '.NET', 'Vue.js', 'Telerik', 'SCRUM', 'QA'],
    current: true,
  },
  {
    id: 'starglob',
    role: 'Soporte Técnico N1 para Embou',
    company: 'STARGLOB Soluciones Informáticas',
    period: 'Abr 2025 – Ago 2025',
    sector: 'Telecomunicaciones · atención a clientes',
    summary:
      'Diagnóstico y resolución de incidencias técnicas, con atención al usuario por teléfono y chat. Gestión de tickets con Jira y configuración de equipos y redes.',
    tech: ['Jira', 'Redes', 'Soporte N1'],
  },
];

export const STUDIES = [
  {
    id: 'dam',
    title: 'Grado Superior en Desarrollo de Aplicaciones Multiplataforma',
    short: 'DAM',
    school: 'Centro San Valero',
    period: '2024 – 2026',
    summary:
      'Backend en Java J2EE con arquitectura en capas, interfaces web responsive, PostgreSQL y Oracle SQL con DAOs, Git/GitHub y despliegue de bases de datos en AWS RDS.',
  },
  {
    id: 'smr',
    title: 'Grado Medio en Sistemas Microinformáticos y Redes',
    short: 'SMR',
    school: 'Colegio Montessori',
    period: '2022 – 2024',
    summary: 'Formación en hardware, sistemas operativos y redes, que me dio la base para entender el software desde dentro.',
  },
];

export const EXTRA = ['Curso de servicios en la nube (Cloud) con AWS', 'Carnet de conducir tipo B'];

// Hito anterior a la formación reglada: los cimientos (final de la línea en Trayectoria, base del edificio en el héroe)
export const ORIGIN = {
  period: '1.º – 3.º ESO',
  title: 'Robótica y primeros pasos',
  place: 'Actividad extraescolar',
  summary: 'Programé pequeños robots con Scratch en una actividad extraescolar. Fue mi primer contacto con la programación y lo que me llevó a estudiar tecnología.',
  tech: ['Scratch', 'Robótica'],
};
