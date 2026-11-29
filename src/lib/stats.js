// Convierte las estadísticas "crudas" de Minecraft (stats.json) en valores listos para mostrar.
// Unidades de Minecraft: tiempo en ticks (20/s), distancias en cm, daño en décimas.

const sum = (obj) => Object.values(obj ?? {}).reduce((total, n) => total + n, 0)

// Todo lo que cuenta como "distancia recorrida" (se excluye la caída)
const DISTANCE_KEYS = [
  'walk',
  'sprint',
  'crouch',
  'swim',
  'fly',
  'climb',
  'boat',
  'horse',
  'walk_under_water',
  'walk_on_water',
].map((k) => `${k}_one_cm`)

/** Resume a un jugador de stats.json en métricas simples. Tolera categorías ausentes. */
export function summarize(player) {
  const s = player.stats ?? {}
  const c = s.custom ?? {}
  const mined = s.mined ?? {}
  const killed = s.killed ?? {}

  return {
    uuid: player.uuid,
    name: player.name,
    playtimeTicks: c.play_time ?? 0,
    deaths: c.deaths ?? 0,
    playerKills: c.player_kills ?? 0,
    mobKills: c.mob_kills ?? sum(killed),
    jumps: c.jump ?? 0,
    sleeps: c.sleep_in_bed ?? 0,
    itemsCrafted: sum(s.crafted),
    craftingTables: c.interact_with_crafting_table ?? 0,
    damageDealt: (c.damage_dealt ?? 0) / 10,
    damageTaken: (c.damage_taken ?? 0) / 10,
    diamonds: (mined.diamond_ore ?? 0) + (mined.deepslate_diamond_ore ?? 0),
    blocksMined: sum(mined),
    distanceKm: DISTANCE_KEYS.reduce((total, k) => total + (c[k] ?? 0), 0) / 100_000,
    waystones: c.waystone_activated ?? 0,
    killed,
    mined,
  }
}
