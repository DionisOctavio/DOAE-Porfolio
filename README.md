# Portfolio — Octavio Álvarez

Portfolio personal de **Dionis Octavio Álvarez Escorcia**, desarrollador Full-Stack en el sector AECO: trayectoria, proyectos, hackathons y stack, presentado como un plano técnico. Incluye «Conóceme», un city builder en pixel art que cuenta su historia.

🌐 **https://octavioalvarez.es/**

> © 2026 Dionis Octavio Álvarez Escorcia. Todos los derechos reservados.
> El código y el contenido de este repositorio **no** tienen licencia libre (`UNLICENSED`). Queda prohibido reproducir, distribuir o transformar su contenido sin autorización escrita, y usarlo para entrenar, ajustar o alimentar sistemas de inteligencia artificial o para minería de textos y datos (art. 4.3 Directiva (UE) 2019/790).

## Puesta en marcha

Requisitos: Node.js 22 o superior.

```bash
npm install
npm run dev        # abre http://localhost:5173
```

Otros comandos:

| Comando | Para qué |
|---|---|
| `npm run build` | Genera la web final en `dist/` |
| `npm run preview` | Sirve `dist/` para revisarla |
| `npm run protect` | Convierte las imágenes de `originales/` a WebP con metadatos de autoría en `public/img/` |

## Cómo está hecho

- **Vite** + JavaScript sin frameworks + CSS. Web 100 % estática.
- Pestañas: el **portfolio** (láminas 00–06: Presentación, Ahora, Trayectoria, Proyectos, Concursos, Stack, Contacto) una **página por proyecto** (`#proyecto/<id>`) y **Conóceme** (`#conoceme`), un juego de gestión de recursos en canvas.
- Cada lámina es una carpeta en `src/features/` con su contenido en `data.js`; los datos compartidos están en `src/shared/data/`.
- Modo papel (claro) y blueprint (oscuro). Todos los colores, incluidos los del pixel art (`--px-*`), están en `src/styles/palette.css`.
- Detalles técnicos completos en [AGENTS.md](AGENTS.md).

## Tareas habituales

**Cambiar textos**: edita el `data.js` de la sección (`src/features/<sección>/data.js`). Datos y enlaces personales en `src/shared/data/links.js`; experiencia y formación en `src/shared/data/career.js` (también alimentan el juego).

**Actualizar el CV**: sustituye `public/Dionis-Octavio-CV.pdf` (mismo nombre).

**Añadir un proyecto** (por ejemplo, uno personal): añade un objeto a `PROJECTS` en `src/shared/data/projects.js` con sus imágenes en `originales/img/` (ver abajo). Sale como tarjeta en «Proyectos» (solo con la portada, `cover`) y con su propia página en `#proyecto/<id>`. Para personalizar esa página usa el campo `page`: `tone: 'dark'` y una lista de `blocks` (`features`, `arch`, `text`).

**Añadir una imagen**
1. Copia el original en su carpeta de `originales/img/` (no se sube a GitHub):
   - `perfil/` — tu foto
   - `proyectos/<id>/` — capturas de cada proyecto (el `id` de `projects.js`, p. ej. `proyectos/ppoc/`)
   - `concursos/<id>/` — fotos de cada concurso (el `id` de `contests.js`)
2. Ejecuta `npm run protect` → genera la misma ruta en `public/img/` como `.webp`.
3. Úsala en el código, p. ej. `img/proyectos/ppoc/acceso.webp`, con su ancho y alto reales.
4. Si la foto **no es tuya**, llámala `ref-mi-foto.jpg`: se publica tal cual, sin tus metadatos, y hay que citar su autoría.

**Añadir un concurso**: añade un objeto a `CONTESTS` en `src/shared/data/contests.js`.

**Añadir un trabajo o estudio**: añade un objeto a `JOBS` o `STUDIES` en `src/shared/data/career.js`.

**Añadir un edificio al juego**: un hito en `MILESTONES` y su aspecto en `LOOKS` (`src/features/game/data.js`); para la ciudad terminada, su posición en `FINISHED`.

## Protección

- Imágenes publicadas a ≤ 1500 px en WebP, con metadatos de autoría y de reserva frente a IA (EXIF/XMP). Sin marca de agua (se puede activar en `scripts/rights.mjs`).
- Clic derecho y arrastre bloqueados sobre las imágenes (disuasorio).
- `<meta>` de derechos, pie legal, `robots.txt` que bloquea rastreadores de IA, `ai.txt` y `.well-known/tdmrep.json`.

## Publicación

Cada `push` a `main` publica la web automáticamente en GitHub Pages (`.github/workflows/deploy.yml`).

Configuración inicial (una sola vez):
1. GitHub → **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. En el proveedor del dominio `octavioalvarez.es`:
   - Registros `A` del dominio raíz → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
   - Registros `AAAA` → `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`.
   - `CNAME` de `www` → `dionisoctavio.github.io`.
3. GitHub → **Settings → Pages → Custom domain**: `octavioalvarez.es`, y activar **Enforce HTTPS** cuando esté disponible.
4. Comprobar que abren `https://octavioalvarez.es/robots.txt`, `/ai.txt` y `/.well-known/tdmrep.json`.

## Contacto

- Email: [dionisoctavioalvarezescorcia@gmail.com](mailto:dionisoctavioalvarezescorcia@gmail.com)
- [LinkedIn](https://www.linkedin.com/in/dionis-octavio-%C3%A1lvarez-escorcia-a1041529a/) · [GitHub](https://github.com/DionisOctavio)
