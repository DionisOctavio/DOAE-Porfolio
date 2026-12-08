# AGENTS.md

Documentación técnica del portfolio de **Dionis Octavio Álvarez Escorcia** para agentes y personas que trabajen en el código.

## 1. Qué es

Portfolio personal de desarrollador Full-Stack (hoy en Hiberus, sector **AECO**: arquitectura, ingeniería, construcción y operación), estático, publicado en **https://octavioalvarez.es/** (GitHub Pages). Contenido en español. Público principal: reclutadores. Identidad visual: **plano técnico** (papel en modo claro, blueprint en oscuro); cada sección es una «lámina» numerada.

Tres pestañas (router por hash):

**`home` — el portfolio**, una página con láminas; la navegación usa anclas:

| Lámina | Ancla | Contenido | Feature |
|---|---|---|---|
| 00 Presentación | `#inicio` | Nombre, rol, CTA, dibujo isométrico SVG de la «ciudad» de su carrera, foto, cajetín con mediciones | `features/hero/` |
| 01 Ahora | `#ahora` | Puesto actual, fases AECO, cita (banda oscura) | `features/now/` |
| 02 Trayectoria | `#trayectoria` | Línea temporal (trabajos, estudios, origen) + «Sobre mí» | `features/timeline/` |
| 03 Proyectos | `#proyectos` | Tarjeta por proyecto: una sola portada + datos; enlaza a su página | `features/projects/` |
| 04 Concursos | `#concursos` | Hackathons y retos + ficha en `<dialog>` | `features/contests/` |
| 05 Stack | `#stack` | Tecnologías como leyenda de materiales (tramas) | `features/stack/` |
| 06 Contacto | `#contacto` | Invitación, acciones, datos (banda oscura) | `features/contact/` |

**`proyecto` — página dedicada de cada proyecto** (`#proyecto/<id>`, `features/project-page/`). Ver §5.

**`conoceme` — «Conóceme»** (`#conoceme`): city builder en pixel art (`features/game/`). Ver §5.

Hashes antiguos `#skills`, `#timeline`, `#gallery`, `#eventos` y `#sobre-mi` redirigen a la lámina actual (`ALIASES` en `core/router.js`).

## 2. Stack y comandos

- **Vite** + **JavaScript vanilla** (ES modules) + CSS plano importado desde JS. Sin framework, sin TypeScript, sin linters, sin tests.
- `sharp` solo en desarrollo, para `npm run protect`.
- Externos enlazados en `index.html`: Google Fonts (*Archivo* con eje `wdth`, *IBM Plex Mono*, *Press Start 2P* para el juego) y Font Awesome 6.4 (CDN).

```bash
npm install
npm run dev        # http://localhost:5173
npm run protect    # tras añadir o cambiar cualquier imagen en originales/
npm run build      # obligatorio antes de subir si se tocan imports o config
npm run preview
```

No hay tests: verifica siempre con `npm run dev` y `npm run build`, en modo claro y oscuro y a 375 px de ancho.

## 3. Estructura de carpetas

```
index.html              # esqueleto estático: cabecera, <section> por bloque, pie legal, <meta> de derechos, script de tema
src/
  main.js               # monta cada feature y después inicializa el core
  core/                 # infraestructura transversal (no sabe nada del contenido)
    router.js           # router por hash (TABS + ALIASES); emite `tabchange`
    theme.js            # modo claro/oscuro (botón, localStorage, theme-color)
    nav.js              # menú desplegable en móvil
    lightbox.js         # visor para img[data-lb]
    reveal.js           # aparición al hacer scroll (lista REVEAL) + vídeos .bg-video
    scroll.js           # cabecera .scrolled, sección activa en la nav, «Volver arriba», [data-progress], [data-print]
    coords.js           # lectura X/Y del puntero en la cabecera (guiño CAD, solo puntero fino)
    protect.js          # bloquea clic derecho/arrastre sobre img/video/canvas/svg
  shared/
    dom.js              # $, $$, reduceMotion, isCalm, ease
    components.js       # sheetHead(), extLink(), list(), tags(), img()
    data/
      links.js          # PROFILE (datos personales, enlaces, CV) y POSTS de LinkedIn
      career.js         # JOBS, STUDIES, EXTRA (fuente: CV) — usados en Ahora, Trayectoria y el juego
      projects.js       # proyectos (aquí se añaden los proyectos personales)
      contests.js       # hackathons y retos
  features/<x>/         # index.js (mountX) · data.js (contenido) · plantillas/comportamiento · *.css
  styles/
    palette.css         # ÚNICA fuente de colores: paletas clara/oscura + tokens semánticos
    base.css            # tipografía, espacios, cabecera, botones, secciones, pie, foco, CSS anti-descarga
scripts/                # rights.mjs · protect-assets.mjs
public/                 # img/ (ya protegidas), Dionis-Octavio-CV.pdf, CNAME, robots.txt, ai.txt, .well-known/
originales/             # MAESTROS de las imágenes — en .gitignore, nunca al repo
.github/workflows/      # deploy.yml (Pages) · sync-branches.yml (main → ramas)
.agents/skills/         # skills de diseño instaladas (UI/UX Pro Max, Web Design Guidelines de Vercel)
```

## 4. Arquitectura y patrones

**Arranque (`src/main.js`)**: 1) `mountX(root)` de cada lámina, `mountProjectPage(.project-page)` y `mountGame(.game-page)`; 2) después el core (`initTheme`, `initNav`, `initCoords`, `initLightbox`, `startRouter`, `initReveals`, `initScrollEffects`, `initProtection`). Toda feature se monta antes del core.

**Features**: cada `index.js` importa su CSS, asigna `root.innerHTML = plantilla()` y engancha el comportamiento. **Para cambiar contenido se tocan `data.js` / `shared/data/*`, nunca las plantillas.** Los datos que aparecen en varias secciones viven solo en `shared/data/`.

**Router**: `TABS = ['home', 'proyecto', 'conoceme']`; hash `#pestaña` o `#pestaña/parámetro`, y `tabchange` lleva `{ tab, param }`. Restaura `document.title` en cada cambio (la pestaña puede cambiarlo). Un hash que no es pestaña pero sí un id de la página abre `home` y hace scroll a esa lámina (p. ej. `#proyecto-unnion`, la tarjeta). Para una pestaña nueva: añadirla a `TABS` y crear su `<div id="tab-x" class="view" hidden>`.

**Comunicación**: solo por el evento `tabchange`; nunca imports entre features.

**Atributos, clases y delegación** (un listener por tipo de evento en `document` o en la raíz de la feature):

| Atributo / clase | Efecto | Módulo |
|---|---|---|
| `.reveal-item`, `.section-head` | Aparece al entrar en pantalla, escalonado entre hermanos | core/reveal.js |
| `[data-progress]` | Línea que se rellena con el scroll (`--p`) e hitos `.lit` | core/scroll.js |
| `.theme-dark` | Banda/elemento con la paleta oscura dentro de la página clara | styles/palette.css |
| `.theme-toggle` / `.nav-toggle` | Cambiar tema / abrir menú móvil | core/theme.js / core/nav.js |
| `[data-lb="grupo"]` (img o botón con img) | Lightbox con recorrido del grupo | core/lightbox.js |
| `[data-print]` | `window.print()` | core/scroll.js |
| `.ct-card[data-i]` | Abre la ficha `CONTESTS[i]` en `<dialog>` | features/contests/dialog.js |
| `a[data-tab]` | Enlace a pestaña; recibe `aria-current="page"` | core/router.js |
| `a[href="#proyecto/<id>"]` | Abre la página del proyecto | core/router.js + features/project-page |

**Colores**: todos en `styles/palette.css`. Los componentes usan solo tokens semánticos (`--bg`, `--surface`, `--accent`, `--text`, `--muted`, `--border`, `--on-accent`), nunca las primitivas `--light-*`/`--dark-*` ni hex. Transparencias con canal: `rgba(var(--accent-rgb), .12)`.

## 5. Funcionalidades especiales

- **Modo papel/blueprint**: claro por defecto (o el del sistema); la elección se guarda en `localStorage`. Un script en `<head>` aplica el tema antes de pintar.
- **Bandas oscuras** (`.theme-dark`) en Ahora y Contacto.
- **CV**: `public/Dionis-Octavio-CV.pdf`, publicado tal cual por decisión del autor (contiene su dirección postal: no copiarla nunca al HTML).

### Páginas de proyecto (`features/project-page/`)

- Se generan al abrir `#proyecto/<id>` desde `shared/data/projects.js`; id desconocido → página «no encontrado».
- Estructura: cabecera (título `h1` que recibe el foco, cajetín Periodo/Encargo/Estado, enlaces, portada grande), «Memoria» (`summary` + materiales), bloques propios y galería con el resto de imágenes, navegación anterior/siguiente.
- **Personalización por proyecto** en el campo `page`: `tone: 'dark'` pone la cabecera en banda oscura; `blocks` es la lista de bloques (`features`, `arch`, `text`; los tipos están en `blocks.js` y se añaden ahí).
- En la tarjeta de la lámina 03 solo se muestra la portada (`cover`, índice en `images`, por defecto 0); todas las imágenes se ven en la página.
- Los textos de los bloques salen de datos reales del autor: no inventar funcionalidades ni cifras.

### «Conóceme» (`features/game/`)

City builder pixel art sobre `<canvas>` (24×16 casillas de 16 px, escalado con `image-rendering: pixelated`).
- `index.js` pinta la interfaz HTML (HUD, herramientas, ficha, expediente) y carga `engine.js` con `import()` solo al abrir la pestaña; pausa el bucle al salir o al ocultar la página.
- `data.js`: recursos (café, conocimiento, código, reputación), `MILESTONES` (9 hitos en orden cronológico, cada uno con coste, producción, consumo y la ficha que desbloquea — los textos salen de `shared/data/`), `TOOLS` (carretera, cafetería, árbol, demoler), `LOOKS` (aspecto de cada edificio), mapa con el Ebro, `INITIAL` y `FINISHED` (ciudad completa para «Ver la ciudad terminada»).
- `sprites.js`: todo el pixel art se dibuja por código con los colores `--px-*` de `palette.css` (sin imágenes).
- Reglas: un edificio solo produce si toca una carretera (la casa siempre produce, para que no haya bloqueos); sin café los consumidores van al 30 %; sobre el río solo puentes; los hitos no se derriban.
- Partida guardada en `localStorage` (`doae-conoceme-v1`). Accesible por teclado (flechas, Intro, Esc), estado en `role="status"`, botones reales para herramientas y fichas; con movimiento reducido no hay animaciones ni partículas.

## 6. Accesibilidad

- Enlace «Saltar al contenido»; un único `h1` visible por pestaña; jerarquía `h2` (secciones) → `h3` → `h4`.
- Foco visible con `:focus-visible` en todo; `scroll-padding-top` para que la cabecera fija no lo tape.
- Acciones con `<button>`, navegación con `<a>`; botones de solo icono con `aria-label`; iconos decorativos con `aria-hidden`.
- Ficha de evento en `<dialog>` nativo (atrapa el foco, Escape cierra, el foco vuelve a la tarjeta).
- Zonas táctiles de 44 px como mínimo; contraste AA en ambos modos.
- `prefers-reduced-motion` y `a11y-calm` desactivan animaciones y apariciones.
- Imágenes con `width`/`height` (sin saltos de maquetación) y `loading="lazy"` salvo la foto del héroe (`fetchpriority="high"`).

## 7. Reglas técnicas para agentes

1. Contenido y comentarios del código en español; comentarios breves que expliquen el *porqué*.
2. Sin dependencias nuevas ni frameworks salvo petición explícita. Vanilla JS + CSS.
3. Datos separados de plantillas; una única fuente para los datos compartidos (`shared/data/`).
4. Colores solo vía variables de `palette.css`.
5. Rutas relativas sin barra inicial (`img/...`; `base: './'`).
6. Interacción por delegación + `data-*` cuando el patrón ya existe.
7. Comunicación entre features por eventos (`tabchange`), sin imports cruzados.
8. Carga diferida de lo pesado (`import()` dinámico, `loading="lazy"`).
9. Accesibilidad: `alt`, `aria-*`, teclado, reduced-motion / `a11y-calm`.
10. No editar `dist/` ni `node_modules/`; no mover ni borrar `originales/` ni carpetas de trabajo de la autoría.
11. Imágenes nuevas siempre vía `originales/` + `npm run protect`; nunca quitar metadatos, avisos legales ni bloqueos de IA.
12. No hacer rediseños no solicitados.

## 8. Protección de la obra y derechos de autor — OBLIGATORIO

Ningún agente puede eliminar ni debilitar estas medidas.

**Flujo de imágenes**
- Carpetas (iguales en `originales/img/` y `public/img/`, con el id de los datos):
  `perfil/` · `proyectos/<id-del-proyecto>/` · `concursos/<id-del-concurso>/`. Nombres cortos y en minúsculas (`web.jpg`, `equipo.jpg`).
- Nunca se pone una imagen directamente en `public/img`. El maestro va en `originales/img/<carpeta>/<nombre>.<jpg|png>` y `npm run protect` genera `public/img/<carpeta>/<nombre>.webp` (lado largo ≤ 1500 px, WebP calidad 92, metadatos EXIF/XMP de autoría y reserva frente a IA/TDM).
- En el código, todas las rutas de imagen propias terminan en `.webp`.
- `originales/` está en `.gitignore`. `public/img` **sí** se versiona (el CI no tiene los originales).
- **Marca de agua: desactivada por decisión de la autoría** (`WATERMARK = ''` en `scripts/rights.mjs`). Para activarla, poner el texto y ejecutar `npm run protect`. Si se activa: pequeña, en la esquina, nunca grande ni centrada.
- `MAX_PX` (1500) no se sube sin que lo pida la autoría.
- **Obra ajena**: el archivo se llama `ref-*`, se publica sin metadatos de esta autoría y se cita con título y autor/estudio.

**Textos legales**: fuente única en `scripts/rights.mjs`. Si cambian, actualizar también las `<meta>` y el pie de `index.html` y volver a ejecutar `npm run protect`.

**En la web**
- `<meta>` estáticas en `index.html`: `author`, `copyright`, `rights`, `robots: noai, noimageai`, `tdm-reservation`, `tdm-policy`, `canonical`.
- Pie legal estático con **prohibición explícita** de entrenamiento de IA y minería de textos y datos (art. 4.3 Directiva (UE) 2019/790). No rebajarlo.
- `core/protect.js` + CSS en `base.css`: sin menú contextual, arrastre ni pulsación larga en medios; vídeos sin descarga ni PiP. No añadir trucos de «bloquear F12».
- `public/robots.txt` (lista de rastreadores de IA: se añaden, nunca se quitan), `public/ai.txt`, `public/.well-known/tdmrep.json`. Solo funcionan en la raíz del dominio.

**Publicación**
- `public/CNAME` = `octavioalvarez.es`.
- `deploy.yml` construye con `npm ci --ignore-scripts && npm run build`, comprueba que `dist/` lleva `CNAME`, `robots.txt`, `ai.txt` y `.well-known/tdmrep.json`, y publica en GitHub Pages. El CI **no** ejecuta `npm run protect`.
- `sync-branches.yml` fusiona `main` en las demás ramas; si hay conflictos abre un issue.

## 9. Reglas de diseño

Identidad **«plano técnico AECO»**, elegida por el autor para alejarse de un portfolio genérico. Se revisa con las skills de `.agents/skills/` (UI/UX Pro Max y la lista de `web-design-guidelines/references/command.md`).

- **Paletas** (peso orientativo): claro `#FFFFFF` 60 % · `#F1F5F9` 25 % · `#2563EB` 10 % · `#0F172A` 5 %; oscuro `#0F172A` 60 % · `#1E293B` 25 % · `#60A5FA` 10 % · `#F8FAFC` 5 %. Ámbar `--mark` solo como marca de obra (cursor, estado, «Conóceme»).
- **Papel**: rejilla de fondo `.paper` (24 px / 120 px) con `--grid-minor`/`--grid-major`; láminas `.sheet` alternando con `.sheet-alt` y `.theme-dark`.
- **Rotulación**: títulos *Archivo* 900 condensada (`wdth` 62–75) en mayúsculas; texto *Archivo*; cotas, etiquetas y fechas en *IBM Plex Mono*; *Press Start 2P* solo en el juego y su botón.
- **Componentes**: `.panel` con marcas de corte en esquinas, `.dim` (línea de cota), radio 4 px, botones rotulados con sombra dura desplazada, numeración de lámina en contorno.
- **Espacios**: escala `--space-1…9`; contenedor 1180 px; rejillas siempre con `minmax(0, …)`.
- **Movimiento**: 150–500 ms, solo `opacity`/`transform`/trazo SVG, nunca `transition: all`.
- **Iconos**: Font Awesome, sin emojis. **Textos**: comillas «», `…`, espacios duros.
- **Responsive** (revisado a 320, 360, 390, 600, 768, 1024, 1280 y 1440 px): menú desplegable ≤ 1080 px; héroe y láminas a una columna ≤ 960 px (el dibujo, máx. 620 px y centrado); tarjetas de proyecto apiladas ≤ 860 px; juego con el mapa a 720 px y scroll horizontal ≤ 760 px (en táctil, tocar construye y arrastrar desplaza); el HUD del juego usa *container query* sobre `.game-main`. `main` y el pie llevan `overflow-x: clip` como red de seguridad. Mínimos: zonas táctiles de 44 px y texto de 12 px (salvo la fuente pixel). Las palabras largas sin cortes (correo) llevan `<wbr>` o `overflow-wrap: anywhere`.
- **Sin metatexto**: la web no explica su propio diseño ni da instrucciones obvias («por eso este portfolio es un plano», «pulsa para ver…», «diseñado a mano…»). Los textos hablan del autor y su trabajo; solo el juego lleva instrucciones de uso.
