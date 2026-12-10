export const SITE_NAME = 'PilinesCraft'

/** Rutas de la web (en inglés). Los enlaces internos salen de aquí, no se escriben a mano. */
export const ROUTES = {
  home: '/',
  join: '/how-to-join',
  mods: '/mods',
  players: '/players',
  leaderboard: '/leaderboard',
  status: '/status',
  gallery: '/gallery',
  rules: '/rules',
  tips: '/tips',
}
export const playerPath = (name) => `${ROUTES.players}/${encodeURIComponent(name)}`
export const modPath = (id) => `${ROUTES.mods}/${id}`

/** Fuente única de la navegación: la usan Navbar (escritorio y móvil). `key` es una clave i18n. */
export const NAV_ITEMS = [
  { to: ROUTES.home, key: 'nav.home', end: true },
  { to: ROUTES.join, key: 'nav.howToJoin' },
  { to: ROUTES.mods, key: 'nav.mods' },
  { to: ROUTES.players, key: 'nav.players' },
  { to: ROUTES.leaderboard, key: 'nav.leaderboard' },
  { to: ROUTES.status, key: 'nav.status' },
  { to: ROUTES.gallery, key: 'nav.gallery' },
  { to: ROUTES.rules, key: 'nav.rules' },
  { to: ROUTES.tips, key: 'nav.tips' },
]

/** Datos públicos del servidor. */
export const SERVER = {
  version: '1.21.1',
}

/** Estado del servidor: lo publica el servidor en /data/status.json (ver useServerStatus). */
// Cada cuánto el script del servidor sube status.json y stats.json
const PUBLISH_EVERY_MS = 15 * 60_000

/** Estadísticas (/data/stats.json): cuánto tiempo se reutiliza la copia en memoria antes de volver a pedirla. */
export const STATS = {
  publishEveryMs: PUBLISH_EVERY_MS,
  maxAgeMs: 5 * 60_000,
}

export const STATUS = {
  publishEveryMs: PUBLISH_EVERY_MS,
  refreshMs: 5 * 60_000, // cada cuánto la web vuelve a leer status.json
  // Se tolera una subida perdida: con más de 2 intervalos sin actualizar, el dato es viejo
  staleAfterMs: 2 * PUBLISH_EVERY_MS,
}
