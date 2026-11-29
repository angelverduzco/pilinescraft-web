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

/**
 * Datos del servidor. `ip` solo se usa para consultar el estado (useServerStatus):
 * no debe mostrarse ni copiarse en ninguna parte de la interfaz.
 */
export const SERVER = {
  ip: '18.188.228.65',
  version: '1.21.1',
}

/** Estado en tiempo real (api.mcsrvstat.us). */
export const STATUS = {
  api: 'https://api.mcsrvstat.us/3',
  refreshMs: 60_000, // la API cachea ~1 min, no tiene sentido consultar más seguido
  timeoutMs: 6_000,
}
