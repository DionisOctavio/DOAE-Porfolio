// Experiencia y formación (fuente: CV de 2026). Se usan en «Ahora», «Trayectoria» y en la obra 3D del héroe.

// JOBS va de lo más reciente a lo más antiguo; con `current: true` un puesto se marca como actual.
export const JOBS = [
  {
    id: 'hiberus',
    role: 'Junior Full Stack .NET & Vue.js Developer',
    company: 'Hiberus IT Development Services',
    period: 'Mar 2026 – Dic 2026',
    sector: 'AECO · software para el sector de la construcción',
    summary:
      'Participé en varios proyectos para el sector de la construcción, unos con Vue.js y otro con una aplicación en C# .NET y Telerik. Tuve desarrollos a mi cargo y trabajé en equipos ágiles con SCRUM.',
    // Detalle del puesto (lámina «Ahora»). Sin nombres de clientes, por confidencialidad.
    points: [
      'Tres meses de prácticas de DAM y, desde junio, contrato en prácticas a jornada completa.',
      'Desarrollo de funcionalidades, resolución de bugs y pruebas unitarias.',
      'Participación en el ciclo de QA y en las reuniones diarias del equipo.',
      'Gestión de tareas en Azure DevOps.',
      'Redacción de documentación técnica y de entregables para cliente.',
      'Trabajo con cifras y procesos propios de la construcción.',
      'Uso de herramientas de IA como Claude y Copilot en el desarrollo.',
    ],
    tech: ['C#', '.NET', 'Vue.js', 'Telerik', 'Azure DevOps', 'Pruebas unitarias', 'SCRUM', 'QA'],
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
      'Backend en Java J2EE con arquitectura en capas, interfaces web responsive, PostgreSQL y Oracle SQL con DAOs, Git/GitHub y despliegue de bases de datos en AWS RDS. También un gestor de encuestas en SAP con base de datos HANA y una web de pedidos e inventario en PHP.',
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
