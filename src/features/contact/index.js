import './contact.css';
import { CONTACT, ACTIONS, DETAILS } from './data.js';

const action = (a) =>
  `<a class="btn ${a.cls || ''}" href="${a.href}"${a.external ? ' target="_blank" rel="noreferrer"' : ''}${a.download ? ' download' : ''}>
    <i class="${a.icon}" aria-hidden="true"></i>${a.label}
  </a>`;

export function mountContact(root) {
  root.innerHTML = `
    <div class="container contact-grid">
      <div class="contact-copy reveal-item">
        <p class="sheet-label">Lámina 06 · Contacto · Firma del proyecto</p>
        <h2 class="contact-title" id="contacto-title">${CONTACT.title}</h2>
        <p class="contact-lead">${CONTACT.lead}</p>
        <div class="contact-actions">${ACTIONS.map(action).join('')}</div>
      </div>
      <div class="signature panel reveal-item">
        <dl>${DETAILS.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
        <p class="sign"><span class="sign-name">Octavio Álvarez</span><span class="mono">Firma del autor · 2026</span></p>
      </div>
    </div>`;
}
