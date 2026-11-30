# PilinesCraft · Web

Sitio web oficial de **PilinesCraft**, un servidor de Minecraft con temática navideña. Reúne en un solo lugar todo lo que un jugador necesita: cómo entrar, qué mods tiene el servidor, quién juega y cómo van los rankings.

Sitio: <https://pilines-craft.hanzeelabs.com>

## Qué hay en el sitio

| Sección         | Ruta                           | Qué muestra                                                                                 |
| --------------- | ------------------------------ | ------------------------------------------------------------------------------------------- |
| **Inicio**      | `/`                            | Presentación del servidor, estado en línea y resumen de cada sección.                       |
| **Cómo entrar** | `/como-entrar`                 | Pasos para instalar el modpack con Prism Launcher y conectarse.                             |
| **Mods**        | `/mods`, `/mods/:id`           | Tarjetas filtrables y buscables; cada mod tiene su página con crafteos, mobs y estructuras. |
| **Jugadores**   | `/jugadores`, `/jugadores/:id` | Miembros con su skin y, al abrir uno, sus estadísticas completas.                           |
| **Top**         | `/tops`                        | Rankings de tiempo jugado, mobs, bloques, distancia, diamantes y muertes.                   |
| **Estado**      | `/estado`                      | Si el servidor está en línea, versión, jugadores conectados y su skin.                      |
| **Galería**     | `/galeria`                     | Capturas de la comunidad con vista ampliada (lightbox).                                     |
| **Reglas**      | `/reglas`                      | Normas del servidor.                                                                        |

## Cómo funciona

Es una aplicación de una sola página (SPA) hecha con **Vite + React 19 (JavaScript) + React Router + Tailwind CSS v4**. No tiene backend: todo el contenido sale de archivos JSON y de dos servicios públicos.

- **Contenido editable sin tocar código:** los textos, mods, jugadores y galería viven en `public/data/*.json`. La web los lee al cargar, así que basta con cambiar el archivo.
- **Estado del servidor:** el propio servidor publica `public/data/status.json` (en línea, jugadores conectados, versión y mensaje) y el script lo actualiza cada 15 minutos y la web lo relee cada 5. Si el archivo lleva más de 30 minutos sin actualizarse o no se puede leer, la web avisa de que el estado puede no ser el real.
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
```

## Estructura

```
src/
├── main.jsx, router.jsx        # arranque y rutas (cada página se carga en diferido)
├── config.js                   # versión de Minecraft, intervalos del estado y navegación (NAV_ITEMS)
├── index.css                   # tema de Tailwind: colores, fuentes y animaciones
├── layouts/RootLayout.jsx      # navbar, luces, nieve y footer compartidos
├── components/                 # piezas reutilizables (ui/, layout/, Lightbox, PlayerAvatar)
├── hooks/                      # useJson, useStats, useServerStatus…
├── lib/                        # stats, leaderboards, formatos, nombres en español, skins
└── pages/                      # una página por ruta
public/
├── data/                       # JSON editables (ver abajo)
└── img/                        # hero, galería, imágenes de mods
```

## Cómo actualizar el contenido

| Quiero…                         | Edito…                                                                                          |
| ------------------------------- | ----------------------------------------------------------------------------------------------- |
| Cambiar la versión de Minecraft | `SERVER` en `src/config.js`                                                                     |
| Cambiar los pasos o reglas      | `public/data/site.json` (`steps`, `rules`, `modpackUrl`, `prismUrl`)                            |
| Añadir o editar un mod          | `public/data/mods.json`                                                                         |
| Dar detalle a un mod            | `"detail": true` en su entrada y un archivo `public/data/mods/<id>.json` (ver `waystones`)      |
| Añadir fotos a la galería       | Copiar la imagen a `public/img/gallery/` y añadir una entrada en `public/data/gallery.json`     |
| Cambiar la imagen de portada    | Reemplazar `public/img/hero/hero.jpeg`                                                          |
| Estado del servidor             | `public/data/status.json`, que escribe el servidor (formato en `CLAUDE.md`)                     |
| Actualizar estadísticas         | Reemplazar `public/data/stats.json` (formato de `world/stats` de Minecraft con `uuid` y `name`) |
| Añadir un ranking               | Una línea en `src/lib/leaderboards.js` (y exponer la métrica en `src/lib/stats.js`)             |
| Traducir un mob o bloque        | `public/data/names.json`                                                                        |

Cada entrada de `gallery.json` admite `src`, `title`, `description` y, opcionalmente, `thumb`, `author` y `date` (`AAAA-MM-DD`).
