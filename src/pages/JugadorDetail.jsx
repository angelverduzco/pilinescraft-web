import { ArrowLeft } from 'lucide-react'
import { Link, useParams } from 'react-router'
import PlayerAvatar from '../components/PlayerAvatar.jsx'
import Card from '../components/ui/Card.jsx'
import ErrorState from '../components/ui/ErrorState.jsx'
import Loader from '../components/ui/Loader.jsx'
import ProgressBar from '../components/ui/ProgressBar.jsx'
import { SITE_NAME } from '../config.js'
import { useStats } from '../hooks/useStats.js'
import { formatKm, formatNumber, formatPlaytime } from '../lib/format.js'
import { blockName, mobName } from '../lib/minecraftNames.js'

const dateFormat = new Intl.DateTimeFormat('es', { dateStyle: 'medium', timeStyle: 'short' })
const TOP_ROWS = 8

const tilesOf = (p) => [
  ['Tiempo jugado', formatPlaytime(p.playtimeTicks)],
  ['Muertes', formatNumber(p.deaths)],
  ['Jugadores eliminados', formatNumber(p.playerKills)],
  ['Mobs derrotados', formatNumber(p.mobKills)],
  ['Bloques minados', formatNumber(p.blocksMined)],
  ['Objetos crafteados', formatNumber(p.itemsCrafted)],
  ['Distancia recorrida', formatKm(p.distanceKm)],
  ['Diamantes encontrados', formatNumber(p.diamonds)],
  ['Daño causado', formatNumber(p.damageDealt)],
  ['Daño recibido', formatNumber(p.damageTaken)],
  ['Saltos', formatNumber(p.jumps)],
  ['Veces que dormiste', formatNumber(p.sleeps)],
]

/** Tarjeta con las N entradas más altas de un contador { id: cantidad } y su barra. */
function TopList({ title, emoji, counts, label }) {
  const rows = Object.entries(counts)
    .filter(([, n]) => n > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, TOP_ROWS)
  const max = rows[0]?.[1] ?? 0

  return (
    <Card>
      <h2 className="font-pixel text-xl text-xmas-gold">
        <span aria-hidden="true">{emoji}</span> {title}
      </h2>
      {rows.length === 0 ? (
        <p className="mt-3 text-sm text-snow/70">Todavía no hay datos.</p>
      ) : (
        <ul className="mt-4 space-y-3">
          {rows.map(([id, n]) => (
            <li key={id}>
              <div className="flex justify-between gap-3 text-sm">
                <span>{label(id)}</span>
                <span className="font-semibold">{formatNumber(n)}</span>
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
  const { name } = useParams()
  const { players, updatedAt, error, loading } = useStats()

  const back = (
    <Link
      to="/jugadores"
      className="inline-flex items-center gap-1 text-sm text-snow/80 underline hover:text-xmas-gold"
    >
      <ArrowLeft className="size-4" /> Todos los jugadores
    </Link>
  )

  if (loading) return <Loader />
  if (error) {
    return (
      <div className="px-4 py-16">
        <ErrorState>No pudimos cargar las estadísticas.</ErrorState>
      </div>
    )
  }

  // Se busca sin distinguir mayúsculas (también acepta el UUID)
  const wanted = name.toLowerCase()
  const player = players.find((p) => p.name.toLowerCase() === wanted || p.uuid === wanted)

  if (!player) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <title>{`Jugador no encontrado · ${SITE_NAME}`}</title>
        <p aria-hidden="true" className="text-5xl">
          🔍
        </p>
        <h1 className="mt-3 text-xmas-gradient font-pixel text-3xl">Jugador no encontrado</h1>
        <p className="mt-2 mb-6 text-snow/70">
          No tenemos estadísticas de «{name}». Puede que aún no haya jugado en el servidor.
        </p>
        {back}
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-5xl px-4 pt-8 pb-20">
      <title>{`${player.name} · ${SITE_NAME}`}</title>
      {back}

      <div className="mt-6 grid gap-4 lg:grid-cols-[16rem_1fr]">
        <Card className="flex flex-col items-center justify-center py-6">
          <PlayerAvatar
            name={player.name}
            uuid={player.uuid}
            type="full"
            size={200}
            className="h-64 w-auto"
          />
          <h1 className="mt-4 text-xmas-gradient text-center font-pixel text-2xl break-all">
            {player.name}
          </h1>
        </Card>

        <dl className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {tilesOf(player).map(([label, value]) => (
            <Card key={label}>
              <dt className="text-xs text-snow/70">{label}</dt>
              <dd className="mt-1 font-pixel text-2xl">{value}</dd>
            </Card>
          ))}
        </dl>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <TopList title="Mobs derrotados" emoji="⚔️" counts={player.killed} label={mobName} />
        <TopList title="Bloques minados" emoji="⛏️" counts={player.mined} label={blockName} />
      </div>

      {updatedAt && (
        <p className="mt-8 text-center text-xs text-snow/50">
          Estadísticas actualizadas: {dateFormat.format(updatedAt)}
        </p>
      )}
    </div>
  )
}
