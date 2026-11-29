import CountUp from './CountUp.jsx'

/** Cifras globales del servidor. `status` es opcional: sin datos reales, "en línea" muestra «—». */
export default function StatsStrip({ status, players }) {
  if (players.length === 0) return null

  const total = (key) => players.reduce((sum, p) => sum + p[key], 0)
  const online = status?.online === true ? status.players : null

  const items = [
    {
      emoji: '🟢',
      label: 'Jugadores en línea',
      value: online?.online ?? null,
      suffix: online?.max ? ` / ${online.max}` : '',
    },
    { emoji: '🎅', label: 'Miembros', value: players.length },
    { emoji: '⏰', label: 'Horas jugadas', value: Math.round(total('playtimeTicks') / 72_000) },
    { emoji: '⛏️', label: 'Bloques minados', value: total('blocksMined') },
    { emoji: '⚔️', label: 'Mobs derrotados', value: total('mobKills') },
  ]

  return (
    <section aria-labelledby="cifras" className="mx-auto max-w-6xl px-4 py-12">
      <h2 id="cifras" className="sr-only">
        El servidor en cifras
      </h2>
      <dl className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {items.map((item) => (
          <div
            key={item.label}
            className="flex flex-col items-center rounded-lg border border-night-600 bg-night-700 p-4 text-center shadow-block last:col-span-2 sm:last:col-span-1"
          >
            <dt className="order-2 mt-1 text-sm text-snow/75">
              <span aria-hidden="true">{item.emoji}</span> {item.label}
            </dt>
            <dd className="order-1 font-pixel text-3xl text-xmas-gold tabular-nums md:text-4xl">
              {item.value === null ? (
                '—'
              ) : (
                <>
                  <CountUp value={item.value} />
                  {item.suffix}
                </>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
