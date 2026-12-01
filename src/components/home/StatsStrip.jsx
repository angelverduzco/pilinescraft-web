import { useI18n } from '../../hooks/useI18n.js'
import Tooltip from '../ui/Tooltip.jsx'
import CountUp from './CountUp.jsx'

/** Cifras globales del servidor. `status` es opcional: sin datos reales, "en línea" muestra «—». */
export default function StatsStrip({ status, players }) {
  const { t } = useI18n()
  if (players.length === 0) return null

  const total = (key) => players.reduce((sum, p) => sum + p[key], 0)
  const online = status?.online === true ? status.players : null

  const items = [
    {
      emoji: '🟢',
      label: t('stats.onlinePlayers'),
      tip: t('stats.onlinePlayersTip'),
      value: online?.online ?? null,
      suffix: online?.max ? ` / ${online.max}` : '',
    },
    { emoji: '🎅', label: t('stats.members'), tip: t('stats.membersTip'), value: players.length },
    {
      emoji: '⏰',
      label: t('stats.hours'),
      tip: t('stats.hoursTip'),
      value: Math.round(total('playtimeTicks') / 72_000),
    },
    {
      emoji: '⛏️',
      label: t('stats.blocks'),
      tip: t('stats.blocksTip'),
      value: total('blocksMined'),
    },
    { emoji: '⚔️', label: t('stats.mobs'), tip: t('stats.mobsTip'), value: total('mobKills') },
  ]

  return (
    <section aria-labelledby="stats-heading" className="mx-auto max-w-6xl px-4 py-12">
      <h2 id="stats-heading" className="sr-only">
        {t('stats.heading')}
      </h2>
      <dl className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {items.map((item) => (
          <Tooltip
            key={item.label}
            content={item.tip}
            className="flex last:col-span-2 sm:last:col-span-1"
          >
            <div className="flex w-full flex-col items-center rounded-lg border border-night-600 bg-night-700 p-4 text-center shadow-block">
              <dt className="order-2 mt-2 text-sm text-snow/75">
                <span aria-hidden="true">{item.emoji}</span> {item.label}
              </dt>
              <dd className="order-1 font-pixel text-xl leading-snug text-xmas-gold tabular-nums">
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
          </Tooltip>
        ))}
      </dl>
    </section>
  )
}
