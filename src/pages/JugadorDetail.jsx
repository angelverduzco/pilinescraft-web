import { ArrowLeft } from 'lucide-react'
import { Link, useParams } from 'react-router'
import PlayerAvatar from '../components/PlayerAvatar.jsx'
import Card from '../components/ui/Card.jsx'
import ErrorState from '../components/ui/ErrorState.jsx'
import Loader from '../components/ui/Loader.jsx'
import ProgressBar from '../components/ui/ProgressBar.jsx'
import UpdatedBadge from '../components/ui/UpdatedBadge.jsx'
import { ROUTES, SITE_NAME } from '../config.js'
import { useI18n } from '../hooks/useI18n.js'
import { useStats } from '../hooks/useStats.js'
import { blockName, mobName } from '../lib/minecraftNames.js'

const TOP_ROWS = 8

const tilesOf = (p, fmt) => [
  ['playtime', fmt.playtime(p.playtimeTicks)],
  ['deaths', fmt.number(p.deaths)],
  ['playerKills', fmt.number(p.playerKills)],
  ['mobKills', fmt.number(p.mobKills)],
  ['blocksMined', fmt.number(p.blocksMined)],
  ['itemsCrafted', fmt.number(p.itemsCrafted)],
  ['distance', fmt.km(p.distanceKm)],
  ['diamonds', fmt.number(p.diamonds)],
  ['damageDealt', fmt.number(p.damageDealt)],
  ['damageTaken', fmt.number(p.damageTaken)],
  ['jumps', fmt.number(p.jumps)],
  ['sleeps', fmt.number(p.sleeps)],
]

/** Tarjeta con las N entradas más altas de un contador { id: cantidad } y su barra. */
function TopList({ title, emoji, counts, label }) {
  const { t, fmt } = useI18n()
  const rows = Object.entries(counts)
    .filter(([, n]) => n > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, TOP_ROWS)
  const max = rows[0]?.[1] ?? 0

  return (
    <Card>
      <h2 className="font-pixel text-sm leading-relaxed text-xmas-gold">
        <span aria-hidden="true">{emoji}</span> {title}
      </h2>
      {rows.length === 0 ? (
        <p className="mt-3 text-sm text-snow/70">{t('playerDetail.noData')}</p>
      ) : (
        <ul className="mt-4 space-y-3">
          {rows.map(([id, n]) => (
            <li key={id}>
              <div className="flex justify-between gap-3 text-sm">
                <span>{label(id)}</span>
                <span className="font-semibold">{fmt.number(n)}</span>
              </div>
              <ProgressBar value={n} max={max} className="mt-1" />
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}

export default function JugadorDetail() {
  const { t, locale, fmt } = useI18n()
  const { name } = useParams()
  const { players, updatedAt, error, loading } = useStats()

  const back = (
    <Link
      to={ROUTES.players}
      className="inline-flex items-center gap-1 text-sm text-snow/80 underline hover:text-xmas-gold"
    >
      <ArrowLeft className="size-4" /> {t('playerDetail.back')}
    </Link>
  )

  if (loading) return <Loader />
  if (error) {
    return (
      <div className="px-4 py-16">
        <ErrorState>{t('playerDetail.error')}</ErrorState>
      </div>
    )
  }

  // Se busca sin distinguir mayúsculas (también acepta el UUID)
  const wanted = name.toLowerCase()
  const player = players.find((p) => p.name.toLowerCase() === wanted || p.uuid === wanted)

  if (!player) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <title>{`${t('playerDetail.notFoundTitle')} · ${SITE_NAME}`}</title>
        <p aria-hidden="true" className="text-5xl">
          🔍
        </p>
        <h1 className="mt-4 text-xmas-gradient font-pixel text-xl leading-snug">
          {t('playerDetail.notFoundTitle')}
        </h1>
        <p className="mt-3 mb-6 text-snow/70">{t('playerDetail.notFoundText', { name })}</p>
        {back}
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-5xl px-4 pt-8 pb-20">
      <title>{`${player.name} · ${SITE_NAME}`}</title>
      {back}

      <UpdatedBadge updatedAt={updatedAt} className="mt-5" />

      <div className="mt-6 grid gap-4 lg:grid-cols-[16rem_1fr]">
        <Card className="flex flex-col items-center justify-center py-6">
          <PlayerAvatar
            name={player.name}
            uuid={player.uuid}
            type="full"
            size={200}
            className="h-64 w-auto"
          />
          <h1 className="mt-4 text-xmas-gradient text-center font-pixel text-sm leading-relaxed break-all">
            {player.name}
          </h1>
        </Card>

        <dl className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {tilesOf(player, fmt).map(([key, value]) => (
            <Card key={key}>
              <dt className="text-xs text-snow/70">{t(`playerDetail.${key}`)}</dt>
              <dd className="mt-2 font-pixel text-base leading-snug">{value}</dd>
            </Card>
          ))}
        </dl>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <TopList
          title={t('playerDetail.mobsTitle')}
          emoji="⚔️"
          counts={player.killed}
          label={(id) => mobName(id, locale)}
        />
        <TopList
          title={t('playerDetail.blocksTitle')}
          emoji="⛏️"
          counts={player.mined}
          label={(id) => blockName(id, locale)}
        />
      </div>
    </div>
  )
}
