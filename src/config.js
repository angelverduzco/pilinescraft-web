export const SITE_NAME = 'PilinesCraft'

/** Fuente única de la navegación: la usan Navbar (escritorio y móvil). */
export const NAV_ITEMS = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/como-entrar', label: 'Cómo entrar' },
  { to: '/mods', label: 'Mods' },
  { to: '/jugadores', label: 'Jugadores' },
  { to: '/tops', label: 'Top' },
  { to: '/estado', label: 'Estado' },
  { to: '/galeria', label: 'Galería' },
  { to: '/reglas', label: 'Reglas' },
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
