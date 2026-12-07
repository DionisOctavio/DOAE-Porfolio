// Pestaña «Conóceme»: la interfaz se pinta al cargar; el motor (canvas) se descarga solo al abrir la pestaña.
import './game.css';
import { RESOURCES } from './data.js';

const hud = () =>
  Object.entries(RESOURCES)
    .map(
      ([k, r]) => `<div class="hud-res" data-res="${k}" style="--c: var(${r.color})">
        <i class="${r.icon}" aria-hidden="true"></i>
        <span class="hud-name">${r.name}</span>
        <span class="hud-val">0</span>
        <span class="hud-rate">+0/s</span>
      </div>`,
    )
    .join('');

export function mountGame(root) {
  root.innerHTML = `
    <div class="container game-wrap">
      <header class="game-head">
        <p class="sheet-label">Conóceme · Modo juego</p>
        <h2 class="game-title" id="game-title">Construye mi trayectoria</h2>
        <p class="game-lead">Produce café, conocimiento, código y reputación, levanta cada etapa de mi carrera y desbloquea su ficha.</p>
        <p class="game-howto mono">Elige una herramienta · pulsa o arrastra sobre el mapa · teclado: flechas + Intro, Esc para soltar</p>
      </header>

      <div class="game-layout">
        <div class="game-main">
          <div class="game-hud" role="group" aria-label="Recursos">${hud()}</div>
          <div class="game-frame">
            <canvas class="game-canvas" tabindex="0" width="384" height="256"
              aria-label="Mapa de la ciudad. Usa las flechas para mover el cursor e Intro para construir o inspeccionar."
              aria-describedby="game-status"></canvas>
          </div>
          <p class="game-status mono" id="game-status" role="status" aria-live="polite">Cargando la ciudad…</p>
          <div class="game-tools" role="group" aria-label="Herramientas de construcción"></div>
          <div class="game-meta">
            <button type="button" class="btn btn-sm game-speed" aria-label="Velocidad del juego">x1</button>
            <button type="button" class="btn btn-sm game-finish"><i class="fa-solid fa-forward-fast" aria-hidden="true"></i>Ver la ciudad terminada</button>
            <button type="button" class="btn btn-sm game-reset">Reiniciar</button>
          </div>
        </div>

        <aside class="game-side" aria-label="Expediente">
          <div class="game-card panel" aria-live="polite"></div>
          <div class="game-file panel">
            <h3 class="game-file-title">Expediente <span class="game-progress mono">0/10</span></h3>
            <ol class="game-log"></ol>
          </div>
          <a class="link-arrow" href="#inicio">Volver al portfolio <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
        </aside>
      </div>
    </div>`;

  // Carga diferida: el motor solo se descarga la primera vez que se abre la pestaña
  let game = null;
  let loading = null;
  document.addEventListener('tabchange', async (e) => {
    if (e.detail.tab !== 'conoceme') return game?.stop();
    loading ||= import('./engine.js').then((m) => (game = m.startGame(root)));
    await loading;
    game.play();
  });
  document.addEventListener('visibilitychange', () => {
    if (!game || root.closest('.view')?.hidden) return;
    document.hidden ? game.stop() : game.play();
  });
}
