export const SITE_NAME = 'PilinesCraft'

/** Rutas de la web (en inglés). Los enlaces internos salen de aquí, no se escriben a mano. */
export const ROUTES = {
  home: '/',
  mods: '/mods',
  players: '/players',
  leaderboard: '/leaderboard',
  gallery: '/gallery',
  rules: '/rules',
  tips: '/tips',
}
export const playerPath = (name) => `${ROUTES.players}/${encodeURIComponent(name)}`

/** Fuente única de la navegación: la usan Navbar (escritorio y móvil). `key` es una clave i18n. */
export const NAV_ITEMS = [
  { to: ROUTES.home, key: 'nav.home', end: true },
  { to: ROUTES.mods, key: 'nav.mods' },
  { to: ROUTES.players, key: 'nav.players' },
  { to: ROUTES.leaderboard, key: 'nav.leaderboard' },
  { to: ROUTES.gallery, key: 'nav.gallery' },
  { to: ROUTES.rules, key: 'nav.rules' },
  { to: ROUTES.tips, key: 'nav.tips' },
]

/** Datos públicos del servidor. */
export const SERVER = {
  version: '1.21.1',
}
