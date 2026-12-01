/**
 * Tablas de clasificación. `key` es una métrica de `summarize()` (lib/stats.js), `labelKey` la
 * clave i18n del título y `format` el nombre del formateador de `fmt` (ver lib/format.js).
 * Para añadir una tabla (economía, eventos…) basta con sumar una entrada aquí, una clave en
 * los mensajes (en.js y es.js) y exponer esa métrica en `summarize()`.
 */
export const LEADERBOARDS = [
  { key: 'playtimeTicks', labelKey: 'leaderboard.playtime', emoji: '⏰', format: 'playtime' },
  { key: 'mobKills', labelKey: 'leaderboard.mobs', emoji: '⚔️', format: 'number' },
  { key: 'blocksMined', labelKey: 'leaderboard.blocks', emoji: '⛏️', format: 'number' },
  { key: 'distanceKm', labelKey: 'leaderboard.distance', emoji: '🛷', format: 'km' },
  { key: 'diamonds', labelKey: 'leaderboard.diamonds', emoji: '💎', format: 'number' },
  { key: 'deaths', labelKey: 'leaderboard.deaths', emoji: '💀', format: 'number' },
]

/** Los `limit` jugadores con mayor valor en `key`. Quien tiene 0 no entra en el ranking. */
export function rank(players, key, limit = 5) {
  return players
    .filter((p) => p[key] > 0)
    .sort((a, b) => b[key] - a[key] || a.name.localeCompare(b.name))
    .slice(0, limit)
}
