// Lámina 06 · Contacto: cierre de la página.
import { PROFILE } from '../../shared/data/links.js';

export const CONTACT = {
  title: 'Hablemos',
  lead:
    'Si quieres comentar un proyecto, una colaboración o cualquier propuesta, estaré encantado de conversar. Respondo a todos los mensajes.',
};

export const ACTIONS = [
  { label: 'Enviar email', href: `mailto:${PROFILE.email}`, icon: 'fa-solid fa-envelope', cls: 'btn-primary' },
  { label: 'LinkedIn', href: PROFILE.linkedin, icon: 'fa-brands fa-linkedin-in', external: true },
  { label: 'GitHub', href: PROFILE.github, icon: 'fa-brands fa-github', external: true },
  { label: 'CV (PDF)', href: PROFILE.cv, icon: 'fa-solid fa-download', download: true },
];

export const DETAILS = [
  // <wbr> tras la @: en móvil el correo corta por ahí y no a mitad de palabra
  ['Email', `<a href="mailto:${PROFILE.email}">${PROFILE.email.replace('@', '@<wbr>')}</a>`],
  ['Teléfono', `<a href="tel:+34${PROFILE.phone.replace(/\s/g, '')}">${PROFILE.phone.replace(/ /g, '&nbsp;')}</a>`],
  ['Base', PROFILE.location],
  ['Movilidad', PROFILE.license],
];
