import { formatKm, formatNumber, formatPlaytime } from './format.js'

/**
 * Tablas de clasificación. `key` es una métrica de `summarize()` (lib/stats.js).
 * Para añadir una tabla (economía, eventos…) basta con sumar una entrada aquí
 * y exponer esa métrica en `summarize()`.
 */
export const LEADERBOARDS = [
  { key: 'playtimeTicks', title: 'Tiempo jugado', emoji: '⏰', format: formatPlaytime },
  { key: 'mobKills', title: 'Mobs derrotados', emoji: '⚔️', format: formatNumber },
  { key: 'blocksMined', title: 'Bloques minados', emoji: '⛏️', format: formatNumber },
  { key: 'distanceKm', title: 'Distancia recorrida', emoji: '🛷', format: formatKm },
  { key: 'diamonds', title: 'Diamantes', emoji: '💎', format: formatNumber },
  { key: 'deaths', title: 'Muertes', emoji: '💀', format: formatNumber },
]

/** Los `limit` jugadores con mayor valor en `key`. Quien tiene 0 no entra en el ranking. */
export function rank(players, key, limit = 5) {
  return players
    .filter((p) => p[key] > 0)
    .sort((a, b) => b[key] - a[key] || a.name.localeCompare(b.name))
    .slice(0, limit)
}
