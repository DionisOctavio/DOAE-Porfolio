// Proyectos. Para añadir uno (p. ej. un proyecto personal), añade un objeto aquí:
// aparece como tarjeta en la lámina «Proyectos» y tiene su propia página en #proyecto/<id>.
// images: todas con dimensiones reales (evitan saltos de maquetación); `cover` = índice de la portada (0 por defecto).
// page: contenido propio de la página del proyecto (ver features/project-page/blocks.js para los tipos de bloque).
import { POSTS } from './links.js';

export const PROJECTS = [
  {
    id: 'unnion',
    title: 'UNNION',
    subtitle: 'Plataforma de voluntariado · TFG',
    period: 'Sep 2025 – Mar 2026',
    role: 'TFG final de DAM',
    status: 'Terminado',
    summary:
      'App móvil que conecta a personas voluntarias con organizaciones ambientales y de emergencias: geolocalización, inscripción a actividades, chat y certificación de horas. Un proyecto de impacto social donde reforcé liderazgo, comunicación y coordinación con entidades colaboradoras.',
    tech: ['React Native (Expo)', 'NestJS', 'TypeScript', 'PostgreSQL', 'DynamoDB', 'AWS RDS'],
    images: [{ src: 'img/unnion-prototipo.webp', w: 1500, h: 841, alt: 'Prototipo de pantallas de la app UNNION' }],
    links: [],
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
    period: 'Jun 2024',
    role: 'Proyecto final de 1º DAM · en equipo',
    status: 'Terminado',
    summary:
      'Web de pedidos online con tienda pública, intranet para empleados y panel de administración. Arquitectura full stack desplegada en AWS: EC2 para la aplicación, RDS para la base de datos, S3 para las imágenes y Route 53 para el dominio.',
    tech: ['Java J2EE', 'HTML/CSS/JS', 'PostgreSQL', 'AWS EC2', 'RDS', 'S3', 'Route 53'],
    images: [
      { src: 'img/web-outlaw-grub.webp', w: 1500, h: 748, alt: 'Página de inicio de la web de Outlaw Grub' },
      { src: 'img/web-outlaw-grub-movil.webp', w: 700, h: 1500, alt: 'Outlaw Grub en el móvil' },
      { src: 'img/outlaw-grub.webp', w: 1380, h: 1039, alt: 'Presentación del proyecto Outlaw Grub ante el tribunal' },
    ],
    links: [
      { label: 'Ver web', href: 'https://outlawgrub.duckdns.org', icon: 'fa-solid fa-arrow-up-right-from-square' },
      { label: 'Publicación', href: POSTS.outlaw, icon: 'fa-brands fa-linkedin' },
    ],
    page: {
      blocks: [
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
      'Migración de una tienda a un stack cloud-native: venta B2C, canal de mayoristas, mini CRM interno y asistente con IA.',
    tech: ['React', 'TypeScript', 'Vite', 'AWS Amplify', 'DynamoDB', 'Cognito'],
    images: [{ src: 'img/protex-wear.webp', w: 1500, h: 818, alt: 'Página de inicio de la tienda Protex Wear' }],
    links: [{ label: 'Ver web', href: 'https://dev.dw4alzwzez7pl.amplifyapp.com/', icon: 'fa-solid fa-arrow-up-right-from-square' }],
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
