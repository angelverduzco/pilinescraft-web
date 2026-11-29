import { Link } from 'react-router'
import PlayerAvatar from '../components/PlayerAvatar.jsx'
import Card from '../components/ui/Card.jsx'
import ErrorState from '../components/ui/ErrorState.jsx'
import Loader from '../components/ui/Loader.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import { useStats } from '../hooks/useStats.js'
import { LEADERBOARDS, rank } from '../lib/leaderboards.js'

const MEDALS = ['🥇', '🥈', '🥉']
const dateFormat = new Intl.DateTimeFormat('es', { dateStyle: 'medium', timeStyle: 'short' })

function Board({ board, players }) {
  const rows = rank(players, board.key)

  return (
    <Card>
      <h2 className="font-pixel text-xl text-xmas-gold">
        <span aria-hidden="true">{board.emoji}</span> {board.title}
      </h2>

      {rows.length === 0 ? (
        <p className="mt-3 text-sm text-snow/70">Todavía no hay datos.</p>
      ) : (
        <ol className="mt-4 space-y-2">
          {rows.map((p, i) => (
            <li key={p.uuid}>
              <Link
                to={`/jugadores/${encodeURIComponent(p.name)}`}
                className={`flex items-center gap-3 rounded-md px-3 py-2 transition-colors ${
                  i === 0
                    ? 'bg-xmas-gold text-night-950 hover:bg-xmas-gold-light'
                    : 'bg-night-800 hover:bg-night-600'
                }`}
              >
                <span className="w-6 text-center font-pixel text-sm">
                  <span className="sr-only">Puesto {i + 1}: </span>
                  <span aria-hidden="true">{MEDALS[i] ?? i + 1}</span>
                </span>
                <PlayerAvatar name={p.name} uuid={p.uuid} size={28} className="size-7 shrink-0" />
                <span className="min-w-0 flex-1 truncate font-semibold">{p.name}</span>
                <span className="font-pixel text-sm">{board.format(p[board.key])}</span>
              </Link>
            </li>
          ))}
        </ol>
      )}
    </Card>
  )
}

export default function Tops() {
  const { players, updatedAt, error, loading } = useStats()

  return (
    <>
      <PageHeader
        emoji="🏆"
        title="Leaderboard"
        subtitle="Los jugadores más destacados del servidor."
      />

      <div className="mx-auto max-w-6xl px-4 pb-20">
        {loading && <Loader />}
        {error && <ErrorState>No pudimos cargar las clasificaciones.</ErrorState>}

        {!loading && !error && (
          <>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {LEADERBOARDS.map((board) => (
                <Board key={board.key} board={board} players={players} />
              ))}
            </div>

            {updatedAt && (
              <p className="mt-8 text-center text-xs text-snow/50">
                Estadísticas actualizadas: {dateFormat.format(updatedAt)}
              </p>
            )}
          </>
        )}
      </div>
    </>
  )
}
