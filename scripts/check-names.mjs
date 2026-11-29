// Lista los IDs de mobs y bloques de public/data/stats.json que aún no tienen traducción
// en public/data/names.json. Uso: npm run names:check
// Sale con código 1 si hay pendientes, para poder usarlo en CI.
import fs from 'node:fs'

const stats = JSON.parse(fs.readFileSync('public/data/stats.json', 'utf8'))
const names = JSON.parse(fs.readFileSync('public/data/names.json', 'utf8'))

const collect = (field) => {
  const counts = new Map()
  for (const player of stats.players) {
    for (const [id, n] of Object.entries(player.stats?.[field] ?? {})) {
      counts.set(id, (counts.get(id) ?? 0) + n)
    }
  }
  return counts
}

const report = (title, field, dict) => {
  const seen = collect(field)
  const missing = [...seen.entries()].filter(([id]) => !(id in dict)).sort((a, b) => b[1] - a[1])
  console.log(`\n${title}: ${missing.length} sin traducir (de ${seen.size})`)
  for (const [id, n] of missing) {
    const hint = id.includes(':') ? '  ← mod (namespace)' : ''
    console.log(`  ${id.padEnd(40)} ${String(n).padStart(8)}${hint}`)
  }
  return missing.length
}

const pending =
  report('Mobs (stats.killed)', 'killed', names.mobs) +
  report('Bloques (stats.mined)', 'mined', names.blocks)

if (pending > 0) {
  console.log(`\nAñade las traducciones a public/data/names.json (${pending} pendientes).`)
  process.exit(1)
}
console.log('\nTodo traducido.')
