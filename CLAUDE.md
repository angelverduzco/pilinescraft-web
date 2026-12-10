# PilinesCraft Web

Sitio del servidor de Minecraft navideño **PilinesCraft** (dominio: `pilinescraft.hanzeelabs.com`). SPA sin backend, en inglés por defecto con selector EN | ES.

## Comandos

```bash
npm run dev            # Vite en :5173 (suele estar ya corriendo; no lanzar otro)
npm run names:check    # mobs/bloques de stats.json sin traducir en names.json
```

No hay tests automatizados. Verificar con `lint`, `format:check`, `build`, `names:check` y revisión en navegador (headless Edge con CDP).

## Reglas de código

- **Todo texto nuevo de la interfaz va en `src/i18n/messages/en.js` y `es.js`, con la misma clave.** Los textos de los JSON de `public/data/` van como `{ "en": "…", "es": "…" }`.
- Las rutas se toman de `ROUTES` en `src/config.js` (`playerPath()`, `modPath()`); no escribirlas a mano. Las rutas están en inglés; las antiguas en español redirigen.
- Lint: no llamar funciones impuras en render (`Date`, etc.) ni hacer `setState` síncrono dentro de un `useEffect`.
- Si se añade un mod o una ruta, actualizar `public/sitemap.xml`.
- `public/data/stats.json` y `status.json` los escribe el servidor: no editarlos a mano ni reformatearlos (están en `.prettierignore`).

## Comportamientos que no se deducen del código

- **La web no conoce la IP del servidor.** No debe aparecer en el código, en la interfaz ni en ninguna petición. El estado llega solo por `status.json`.
- **Estado:** se relee cada 5 min; el script sube el archivo cada 15 min (`PUBLISH_EVERY_MS` en `src/config.js`; si cambia el script, cambiar esa constante). Con `updatedAt` de más de 30 min, o si falla la lectura, la pastilla muestra «Status unknown», `OnlineNow` se oculta y `/status` avisa en amarillo.
- **Stats:** `useStats` reutiliza la copia en memoria 5 min (`STATS.maxAgeMs`). `useJson` usa `cache: 'no-cache'`.
- **Skins:** `render.crafty.gg` devuelve 403 a clientes sin User-Agent de navegador (por ejemplo `curl`); el orden de respaldo está en `src/lib/skins.js`.
- **Rankings:** quien tiene 0 en una métrica no entra en el ranking.
- **Tooltip:** se oculta con `display: none`, no con `invisible`. Con `invisible` ocupaba espacio y desbordaba en móvil.
- **Luces navideñas:** `ChristmasLights` no fija su posición; quien lo use debe pasar `relative` o `absolute` en `className`.
- **Fondo del hero:** `HeroBackground` rota (cada 8 s, con fundido) entre las fotos de `gallery.json`, en su orden. Descarga cada foto antes de mostrarla y solo mantiene 2 capas. Con movimiento reducido se queda en la primera. `hero.jpeg` queda como respaldo si `gallery.json` falla y como imagen de Open Graph.
- **Scrollbar y overflow:** `scrollbar-gutter: stable` y `overflow-x: clip` en `src/index.css` evitan saltos y scroll horizontal; no quitarlos.
- **Fuente pixel:** Press Start 2P solo tiene peso 400. No usar `font-bold` con `font-pixel`, y usar tamaños pequeños.
- **Mod cards:** el enlace del título cubre toda la tarjeta (`::after`). Por eso los enlaces externos van fuera de ese enlace.
- **`names.json`:** `es` debe estar completo; `en` solo necesita IDs de mods con namespace.

## Pendiente

- Descripciones de mods generadas por IA y sus traducciones: revisarlas. Solo Waystones tiene detalle real, y es de ejemplo.
- Faltan los `links` de los demás mods.
- Reglas en `site.json`: provisionales, tomadas de la referencia de diseño.
- Consejos en `public/data/tips.json` (`/tips`): lista plana de `{ title, text }` en `{en,es}`. Los dos actuales son de ejemplo; sustituirlos por consejos reales.
- Fotos de la galería en WebP y autor/fecha por foto.
