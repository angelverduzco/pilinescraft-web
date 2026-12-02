# PilinesCraft · Web

Sitio web oficial de **PilinesCraft**, un servidor de Minecraft con temática navideña. Reúne en un solo lugar todo lo que un jugador necesita: cómo entrar, qué mods tiene el servidor, quién juega y cómo van los rankings.

Sitio: <https://pilines-craft.hanzeelabs.com>

La web está en **inglés y español**: se abre en inglés y el selector **EN | ES** de la barra superior cambia el idioma (el navegador recuerda la elección).

## Qué hay en el sitio

| Sección         | Ruta                         | Qué muestra                                                                                    |
| --------------- | ---------------------------- | ---------------------------------------------------------------------------------------------- |
| **Home**        | `/`                          | Presentación del servidor, estado en línea, cuenta atrás a Navidad, cifras, podio y adelantos. |
| **How to join** | `/how-to-join`               | Pasos para pedir la whitelist, instalar el modpack con Prism Launcher y conectarse.            |
| **Mods**        | `/mods`, `/mods/:id`         | Tarjetas con buscador y enlaces; cada mod tiene su página con crafteos, mobs y estructuras.    |
| **Players**     | `/players`, `/players/:name` | Miembros con su skin y, al abrir uno, sus estadísticas completas.                              |
| **Leaderboard** | `/leaderboard`               | Rankings de tiempo jugado, mobs, bloques, distancia, diamantes y muertes.                      |
| **Status**      | `/status`                    | Si el servidor está en línea, versión, jugadores conectados y su skin.                         |
| **Gallery**     | `/gallery`                   | Capturas de la comunidad con vista ampliada (lightbox).                                        |
| **Rules**       | `/rules`                     | Normas del servidor.                                                                           |

Las rutas antiguas en español (`/como-entrar`, `/jugadores`, `/tops`, `/estado`, `/galeria`, `/reglas`) redirigen a las nuevas.

## Cómo funciona

Es una aplicación de una sola página (SPA) hecha con **Vite + React 19 (JavaScript) + React Router + Tailwind CSS v4**. No tiene backend: todo el contenido sale de archivos JSON y de dos servicios públicos de skins.

- **Contenido editable sin tocar código:** los textos, mods, jugadores y galería viven en `public/data/*.json`. La web los lee al cargar, así que basta con cambiar el archivo.
- **Dos idiomas:** los textos de la interfaz están en `src/i18n/messages/` y los de los JSON se escriben como `{ "en": "…", "es": "…" }`.
- **Estado del servidor:** el propio servidor publica `public/data/status.json` (en línea, jugadores conectados, versión y mensaje); el script lo actualiza cada 15 minutos y la web lo relee cada 5. Si el archivo lleva más de 30 minutos sin actualizarse o no se puede leer, la web avisa de que el estado puede no ser el real.
- **Skins:** se piden a [crafty.gg](https://crafty.gg) y, si no responde, a [mc-heads.net](https://mc-heads.net); como último recurso se usa una imagen local.
- **Estadísticas:** `public/data/stats.json` contiene los datos en bruto de Minecraft y el servidor lo actualiza cada 15 minutos. La web los convierte a unidades legibles (horas, kilómetros) y calcula los rankings en el navegador.

## Desarrollo

Requiere Node.js 20.19 o superior (o 22.12+).

```bash
npm install
npm run dev            # servidor local con recarga en caliente
npm run build          # build de producción en dist/
npm run preview        # sirve dist/ localmente
npm run lint           # oxlint
npm run format         # prettier (ordena también las clases de Tailwind)
npm run format:check   # comprueba el formato sin modificar archivos
npm run names:check    # mobs y bloques de stats.json que faltan por traducir
```

## Estructura

```
src/
├── main.jsx, router.jsx        # arranque y rutas (cada página se carga en diferido)
├── config.js                   # rutas, navegación, versión de Minecraft e intervalos del estado
├── index.css                   # tema de Tailwind: colores, fuentes y animaciones
├── i18n/                       # proveedor de idioma y textos de la interfaz (en.js, es.js)
├── layouts/RootLayout.jsx      # navbar, nieve y footer compartidos
├── components/                 # piezas reutilizables (ui/, layout/, home/, Lightbox, ModCard…)
├── hooks/                      # useI18n, useJson, useStats, useServerStatus
├── lib/                        # stats, leaderboards, formatos, nombres de mobs y bloques, skins
└── pages/                      # una página por ruta
public/
├── data/                       # JSON editables (ver abajo)
└── img/                        # hero, galería, imágenes de mods
```

## Cómo actualizar el contenido

| Quiero…                         | Edito…                                                                                                                        |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Cambiar la versión de Minecraft | `SERVER` en `src/config.js`                                                                                                   |
| Cambiar los pasos o reglas      | `public/data/site.json` (`steps`, `rules`, `modpackUrl`, `prismUrl`); los textos llevan `en` y `es`                           |
| Añadir o editar un mod          | `public/data/mods.json` (texto en `en` y `es`)                                                                                |
| Poner enlaces a un mod          | `"links": [{ "label": "Modrinth", "url": "https://…" }]` en su entrada de `mods.json`                                         |
| Dar detalle a un mod            | `"detail": true` en su entrada y un archivo `public/data/mods/<id>.json` (ver `waystones`)                                    |
| Añadir fotos a la galería       | Copiar la imagen a `public/img/gallery/` y añadir una entrada en `public/data/gallery.json`                                   |
| Cambiar el fondo del hero       | Se rota solo entre las fotos de `gallery.json`; `public/img/hero/hero.jpeg` es el respaldo y la imagen al compartir el enlace |
| Estado del servidor             | `public/data/status.json`, que escribe el servidor (formato en `CLAUDE.md`)                                                   |
| Actualizar estadísticas         | Reemplazar `public/data/stats.json` (formato de `world/stats` de Minecraft con `uuid` y `name`)                               |
| Añadir un ranking               | `src/lib/leaderboards.js`, su título en `src/i18n/messages/` y la métrica en `src/lib/stats.js`                               |
| Traducir un mob o bloque        | `public/data/names.json` (`es` completo; `en` solo para los IDs de mods)                                                      |
| Cambiar un texto de la interfaz | `src/i18n/messages/en.js` y `es.js` (la misma clave en los dos)                                                               |

Cada entrada de `gallery.json` admite `src`, `title`, `description` (ambos `{ en, es }`) y, opcionalmente, `thumb`, `author` y `date` (`AAAA-MM-DD`).
