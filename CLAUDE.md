# PilinesCraft Web

Sitio del servidor de Minecraft navideño **PilinesCraft** (dominio: `pilinescraft.hanzeelabs.com`). SPA sin backend: Vite + React 19 (JavaScript, sin TypeScript) + React Router (`react-router`, v8) + Tailwind CSS v4. Idioma de la interfaz y del contenido: español.

## Comandos

```bash
npm run dev            # Vite en :5173 (suele estar ya corriendo; no lanzar otro)
npm run build          # build de producción en dist/
npm run lint           # oxlint (debe quedar sin avisos)
npm run format         # prettier (+ orden de clases Tailwind); format:check para solo comprobar
```

No hay tests automatizados. Para verificar: `lint`, `format:check`, `build`, y revisar en navegador (headless Edge con `--screenshot` o CDP).

## Arquitectura

- `src/router.jsx`: `createBrowserRouter`, páginas con `lazy`. `RootLayout` aporta navbar, luces, nieve, y footer. La navegación sale de `NAV_ITEMS` en `src/config.js` (única fuente).
- `src/config.js`: `SITE_NAME`, `NAV_ITEMS`, `SERVER` (host y versión de Minecraft) y `STATUS` (API de estado, intervalos).
- `src/pages/`: una página por ruta (`Home`, `ComoEntrar`, `Mods`, `ModDetail`, `Jugadores`, `JugadorDetail`, `Tops`, `Estado`, `Galeria`, `Reglas`, `NotFound`, `RouteError`).
- `src/components/`: `ui/` (Card, Button, StatusPill, SearchInput, FilterChips, ProgressBar, Loader, ErrorState, PageHeader), `layout/` (Navbar, Footer, Snow, ChristmasLights), `home/` (bloques de la Home: ChristmasCountdown, OnlineNow, StatsStrip + CountUp, TopPodium, ModsPreview, GalleryCarousel, FestiveDivider, Reveal), `ModCard` (compartida por `/mods` y la Home), `PlayerAvatar`, `Lightbox`.
- `src/hooks/`: `useJson(url, {maxAge})` (caché en memoria, `url` nula = no pide), `useStats`, `useServerStatus`.
- `src/lib/`: `stats.js` (`summarize` de stats.json), `leaderboards.js` (`LEADERBOARDS` + `rank`), `format.js`, `minecraftNames.js` (mobs/bloques en español), `skins.js`, `motion.js` (`prefersReducedMotion`).
- Estilos: Tailwind v4 con tema en `src/index.css` (`@theme`: colores `night-*`, `xmas-*`, `snow`; fuentes `font-pixel`/`font-sans`; utilidades `text-xmas-gradient` y `shadow-block`). No hay `tailwind.config.js`.

## Datos (`public/data/`, se leen con `fetch` en runtime, no se importan)

- `site.json`: `steps`, `rules`, `modpackUrl` (vacío = botón de descarga desactivado), `prismUrl`.
- `mods.json`: `{categories, mods[]}`. Un mod con `"detail": true` carga además `mods/<id>.json` (`sections` de tipo `crafteos|mobs|estructuras`, items con `image`, `details`, `instructions`). Solo `waystones` tiene detalle y es contenido de ejemplo (`sample: true`).
- `stats.json`: lo genera/sobrescribe el servidor de Minecraft con estadísticas en bruto (`players[].uuid/name/stats.{custom,killed,mined,crafted,…}`). Unidades de Minecraft: tiempo en ticks, distancias en cm, daño en décimas. **No editarlo a mano ni reformatearlo** (está en `.prettierignore`); `availableStats` no se usa.
- `gallery.json`: `[{src, title, description, thumb?, author?, date?}]`; imágenes en `public/img/gallery/`.
- `status-fallback.json`: respaldo estático del estado (`online: null` = desconocido).

## Comportamientos a tener presentes

- **La IP del servidor no se muestra en ninguna parte de la interfaz** (ni se copia): vive solo en `SERVER.ip` de `src/config.js` y únicamente la usa `useServerStatus` para consultar el estado. «Cómo entrar» indica que la pida a un administrador. Ojo: sigue estando en el JS compilado y en la petición a mcsrvstat; ocultarla de verdad requeriría que el estado lo genere el servidor (p. ej. un `status.json`).
- **Estado en vivo:** `useServerStatus` consulta `api.mcsrvstat.us/3/<host>` cada 60 s (pausa con la pestaña oculta). Orden de respaldo: dato en vivo → último dato bueno en `localStorage` → `status-fallback.json`. Los datos de respaldo no se presentan como reales (pastilla «Estado desconocido», aviso amarillo).
- **Skins:** `PlayerAvatar` prueba `render.crafty.gg` (acepta UUID o nombre; **devuelve 403 a clientes sin User-Agent de navegador**, p. ej. `curl`), luego `mc-heads.net`, luego `/img/ui/steve.svg`.
- **Stats frescas:** `useStats` usa `maxAge` de 60 s y `useJson` hace `fetch` con `cache: 'no-cache'`.
- **Rankings:** quien tiene 0 en una métrica no entra. Para añadir uno: exponer la métrica en `summarize()` y sumar una entrada en `LEADERBOARDS`.
- Los filtros de `/mods` viven en la URL (`?cat=&q=`).
- Accesibilidad ya cubierta: enlace «Saltar al contenido», `aria-current` vía `NavLink`, `prefers-reduced-motion` en nieve y luces, `<dialog>` modal en el lightbox. Mantener un solo `h1` por página.

## Convenciones

- JS con JSX, sin punto y coma, comillas simples (Prettier). Componentes en PascalCase, hooks `useX`.
- Lint (oxlint) con `react/only-export-components` y reglas de pureza: no llamar a funciones impuras en render (`Date`, etc.) ni hacer `setState` síncrono dentro de un `useEffect`.
- Para `<title>` se usa el elemento `<title>` de React 19 dentro de cada página (`PageHeader` lo hace).
- Meta de redes (Open Graph/Twitter), `robots.txt` y `sitemap.xml` apuntan al dominio de producción; si se añade un mod o ruta, actualizar `public/sitemap.xml`.
- Sin commits todavía en el repo; `referencias/` son capturas de diseño y no se despliegan.

## Pendiente

- Descripciones de mods generadas por IA: revisarlas; sin detalle real de crafteos/mobs/estructuras salvo el ejemplo de Waystones.
- Reglas en `site.json` son provisionales (tomadas de la referencia de diseño).
- URL del zip del modpack (`modpackUrl`), WebP para las fotos y autor/fecha en la galería.

## Home

Escaparate con datos reales: hero (estado, cuenta atrás a Navidad, «Conectados ahora») → cifras animadas → bienvenida → podio del Top → mods destacados (primero los de la categoría `navidad`) → carrusel de galería (abre el `Lightbox`) → llamado final. `Home.jsx` llama una sola vez a `useServerStatus` y `useStats` y reparte los datos. Los bloques que dependen de `stats.json` se ocultan si falla; `OnlineNow` solo aparece con datos en vivo. Las secciones entran con `Reveal` (fade-up) y todo respeta `prefers-reduced-motion`. Los `id` de los títulos (`#cifras`, `#podio`, `#mods-destacados`, `#galeria-home`) están en el `<h2>`, no en la `<section>`.
