// Proyectos. Para añadir uno (p. ej. un proyecto personal), añade un objeto aquí:
// aparece como tarjeta en la lámina «Proyectos» y tiene su propia página en #proyecto/<id>.
// images: todas con dimensiones reales (evitan saltos de maquetación); `cover` = índice de la portada (0 por defecto).
// page: contenido propio de la página del proyecto (ver features/project-page/blocks.js para los tipos de bloque).
// period, role, status, tech y links son opcionales: si están vacíos no se muestran.
// Imágenes: maestros en originales/img/proyectos/<id>/ → npm run protect → img/proyectos/<id>/<nombre>.webp
import { POSTS } from './links.js';

export const PROJECTS = [
  {
    id: 'ppoc',
    title: 'PPOC Assistant',
    subtitle: 'Gestión para comunidades y voluntariado',
    period: 'May 2023 – hoy',
    role: 'Proyecto personal',
    status: 'En producción',
    summary:
      'Aplicación web full stack para gestionar congregaciones y voluntariado. Organiza usuarios, turnos, disponibilidad, asignaciones y planificaciones mensuales, e incluye estadísticas, control de acceso por roles y herramientas administrativas.',
    tech: ['React', 'TypeScript', 'Vite', 'Node.js', 'NestJS', 'PostgreSQL', 'Prisma', 'Swagger/OpenAPI'],
    images: [{ src: 'img/proyectos/ppoc/acceso.webp', w: 1500, h: 937, alt: 'Pantalla de acceso de PPOC Assistant' }],
    links: [{ label: 'Ver web', href: 'https://ppocassistant.net/', icon: 'fa-solid fa-arrow-up-right-from-square' }],
    page: {
      blocks: [
        {
          type: 'text',
          title: 'Qué resuelve',
          text: 'Centraliza y simplifica la gestión diaria de congregaciones y de sus equipos de voluntariado. Reúne en una única plataforma las personas, los turnos y la disponibilidad, las asignaciones, la planificación mensual y la información operativa.',
        },
        {
          type: 'text',
          title: 'Evolución',
          text: 'Empezó en mayo de 2023 como un pequeño proyecto que me propuso un amigo y fue creciendo hasta convertirse en una plataforma interna. Hoy la usan más de diez personas desde varias ubicaciones, en ordenador y en móvil. La versión actual se estrenó en agosto de 2025 y sigue en mantenimiento continuo.',
        },
        {
          type: 'features',
          title: 'Funcionalidades',
          items: [
            { icon: 'fa-solid fa-people-group', title: 'Personas y turnos', text: 'Congregaciones, usuarios, voluntarios, turnos y disponibilidad.' },
            { icon: 'fa-solid fa-calendar-days', title: 'Planificación', text: 'Coordinación de asignaciones y planificación mensual.' },
            { icon: 'fa-solid fa-wand-magic-sparkles', title: 'Asignación automática', text: 'Un algoritmo reparte los turnos al instante a partir de parámetros.' },
            { icon: 'fa-solid fa-triangle-exclamation', title: 'Incidencias', text: 'Registro y seguimiento de incidencias.' },
            { icon: 'fa-solid fa-chart-column', title: 'Estadísticas', text: 'Paneles, informes e histórico de voluntarios.' },
            { icon: 'fa-solid fa-user-shield', title: 'Roles y permisos', text: 'Control de acceso por rol y por congregación.' },
            { icon: 'fa-solid fa-clipboard-list', title: 'Administración', text: 'Revisión de solicitudes y consulta de actividad mediante auditoría.' },
            { icon: 'fa-solid fa-file-lines', title: 'Comunicación y documentos', text: 'Comunicaciones y generación de documentos de planificación.' },
          ],
        },
        {
          type: 'arch',
          title: 'Arquitectura',
          items: [
            ['Frontend', 'React, TypeScript y Vite'],
            ['Backend', 'Node.js, NestJS y TypeScript'],
            ['Persistencia', 'PostgreSQL con Prisma ORM y migraciones versionadas'],
            ['API', 'REST documentada con Swagger/OpenAPI'],
            ['Calidad', 'Validación de datos, autorización por roles, paginación y pruebas automatizadas'],
          ],
        },
      ],
    },
  },
  {
    id: 'unnion',
    title: 'UNNION',
    subtitle: 'Plataforma de voluntariado · TFG',
    period: 'Sep 2025 – Mar 2026',
    role: 'TFG final de DAM',
    status: 'Terminado',
    summary:
      'App móvil que conecta a personas voluntarias con organizaciones ambientales y de emergencias. Permite encontrar actividades cercanas por geolocalización, inscribirse en ellas, hablar por chat con las entidades y certificar las horas de voluntariado. Es un proyecto de impacto social en el que reforcé el liderazgo, la comunicación y la coordinación con entidades colaboradoras.',
    tech: ['React Native (Expo)', 'NestJS', 'TypeScript', 'PostgreSQL', 'DynamoDB', 'AWS RDS', 'Sockets'],
    images: [{ src: 'img/proyectos/unnion/prototipo.webp', w: 1500, h: 841, alt: 'Prototipo de pantallas de la app UNNION' }],
    links: [{ label: 'Ver web', href: 'https://unnion.es/', icon: 'fa-solid fa-arrow-up-right-from-square' }],
    page: {
      tone: 'dark',
      blocks: [
        {
          type: 'features',
          title: 'Qué hace la app',
          items: [
            { icon: 'fa-solid fa-location-dot', title: 'Geolocalización', text: 'Encuentra actividades de voluntariado cerca.' },
            { icon: 'fa-solid fa-clipboard-check', title: 'Inscripción', text: 'Apúntate a las actividades de cada organización.' },
            { icon: 'fa-solid fa-comments', title: 'Chat', text: 'Comunicación directa entre voluntariado y entidades.' },
            { icon: 'fa-solid fa-certificate', title: 'Certificación de horas', text: 'Las horas de voluntariado quedan acreditadas.' },
          ],
        },
        {
          type: 'arch',
          title: 'Mi papel',
          items: [
            ['Arquitectura', 'Elegí la arquitectura de la app y definí la forma de trabajo del equipo'],
            ['Versiones', 'Controlé las versiones y los despliegues'],
            ['Mensajería', 'Desarrollé el chat interno con sockets y dos bases de datos, PostgreSQL y DynamoDB, pensado para más de 100 usuarios con recursos de servidor limitados'],
            ['Documentación', 'Redacté la documentación técnica de la memoria'],
          ],
        },
        {
          type: 'text',
          title: 'Lo que me llevo',
          text: 'Un proyecto de impacto social con organizaciones ambientales y de emergencias reales. Además de la parte técnica, reforcé liderazgo, comunicación y coordinación con las entidades colaboradoras.',
        },
      ],
    },
  },
  {
    id: 'outlaw-grub',
    title: 'Outlaw Grub',
    subtitle: 'Hamburguesería online · Champion Burger',
    period: 'Jun 2025',
    role: 'Proyecto final de 1º DAM · coordinación de un equipo de 3',
    status: 'Terminado',
    summary:
      'Web de pedidos online con tienda pública, intranet para empleados y panel de administración. Arquitectura full stack desplegada en AWS: EC2 para la aplicación, RDS para la base de datos, S3 para las imágenes y Route 53 para el dominio.',
    tech: ['Java J2EE', 'HTML/CSS/JS', 'PostgreSQL', 'AWS EC2', 'RDS', 'S3', 'Route 53'],
    images: [
      { src: 'img/proyectos/outlaw-grub/web.webp', w: 1500, h: 748, alt: 'Página de inicio de la web de Outlaw Grub' },
      { src: 'img/proyectos/outlaw-grub/web-movil.webp', w: 700, h: 1500, alt: 'Outlaw Grub en el móvil' },
      { src: 'img/proyectos/outlaw-grub/presentacion.webp', w: 1380, h: 1039, alt: 'Presentación del proyecto Outlaw Grub ante el tribunal' },
    ],
    links: [
      { label: 'Publicación', href: POSTS.outlaw, icon: 'fa-brands fa-linkedin' },
    ],
    page: {
      blocks: [
        {
          type: 'text',
          title: 'Mi papel',
          text: 'Coordiné un equipo de tres personas. Un compañero se centraba en el backend y la base de datos, y otro en el frontend y las conexiones. Yo preparé la arquitectura inicial, organicé el trabajo para que todo se integrara y se subiera bien, y desarrollé partes del backend y del frontend.',
        },
        {
          type: 'features',
          title: 'Tres aplicaciones en una',
          items: [
            { icon: 'fa-solid fa-store', title: 'Tienda pública', text: 'Carta y pedidos online para clientes.' },
            { icon: 'fa-solid fa-id-badge', title: 'Intranet', text: 'Herramientas internas para el personal.' },
            { icon: 'fa-solid fa-sliders', title: 'Administración', text: 'Panel de gestión del negocio.' },
          ],
        },
        {
          type: 'arch',
          title: 'Arquitectura en AWS',
          items: [
            ['EC2', 'Servidor de la aplicación Java J2EE'],
            ['RDS', 'Base de datos PostgreSQL'],
            ['S3', 'Almacenamiento de imágenes'],
            ['Route 53', 'Dominio y DNS'],
          ],
        },
      ],
    },
  },
  {
    id: 'protex-wear',
    title: 'Protex Wear',
    subtitle: 'E-commerce serverless',
    period: '',
    role: 'Migración cloud-native',
    status: 'En curso',
    summary:
      'Migración de una tienda a un stack cloud-native, con venta B2C, canal de mayoristas, mini CRM interno y asistente con IA.',
    tech: ['React', 'TypeScript', 'Vite', 'AWS Amplify', 'DynamoDB', 'Cognito'],
    images: [{ src: 'img/proyectos/protex-wear/inicio.webp', w: 1500, h: 818, alt: 'Página de inicio de la tienda Protex Wear' }],
    links: [],
    page: {
      blocks: [
        {
          type: 'features',
          title: 'Alcance',
          items: [
            { icon: 'fa-solid fa-bag-shopping', title: 'Venta B2C', text: 'Tienda online para cliente final.' },
            { icon: 'fa-solid fa-boxes-stacked', title: 'Mayoristas', text: 'Canal propio para venta al por mayor.' },
            { icon: 'fa-solid fa-address-book', title: 'Mini CRM', text: 'Gestión interna de clientes.' },
            { icon: 'fa-solid fa-robot', title: 'Asistente con IA', text: 'Ayuda integrada en la tienda.' },
          ],
        },
      ],
    },
  },
];

export const coverOf = (p) => p.images[p.cover || 0];
