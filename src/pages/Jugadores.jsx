import { useState } from 'react'
import PlayerAvatar from '../components/PlayerAvatar.jsx'
import Card from '../components/ui/Card.jsx'
import ErrorState from '../components/ui/ErrorState.jsx'
import Loader from '../components/ui/Loader.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import SearchInput from '../components/ui/SearchInput.jsx'
import { useStats } from '../hooks/useStats.js'
import { formatPlaytime, normalizeText } from '../lib/format.js'

const dateFormat = new Intl.DateTimeFormat('es', { dateStyle: 'medium', timeStyle: 'short' })

export default function Jugadores() {
  const { players, updatedAt, error, loading } = useStats()
  const [query, setQuery] = useState('')

  const q = normalizeText(query.trim())
  const visible = players.filter((p) => normalizeText(p.name).includes(q))

  return (
    <>
      <PageHeader
        emoji="🎅"
        title="Jugadores"
        subtitle="Elige un jugador para ver todas sus estadísticas."
      />

      <div className="mx-auto max-w-5xl px-4 pb-20">
        {loading && <Loader />}
        {error && <ErrorState>No pudimos cargar las estadísticas de los jugadores.</ErrorState>}

        {!loading && !error && (
          <>
            <SearchInput
              value={query}
              onChange={setQuery}
              placeholder="Buscar jugador…"
              className="mx-auto mb-8 max-w-sm"
            />

            <p role="status" className="sr-only">
              {visible.length} {visible.length === 1 ? 'jugador' : 'jugadores'}
            </p>

            {visible.length === 0 ? (
              <p className="py-12 text-center text-snow/70">No hay jugadores con ese nombre.</p>
            ) : (
              <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                {visible.map((p) => (
                  <li key={p.uuid} className="flex">
                    <Card
                      to={`/jugadores/${encodeURIComponent(p.name)}`}
                      className="flex w-full flex-col items-center text-center"
                    >
                      <PlayerAvatar name={p.name} uuid={p.uuid} size={80} className="size-20" />
                      <p className="mt-3 w-full truncate font-pixel text-base">{p.name}</p>
                      <p className="mt-1 text-sm text-snow/70">
                        <span aria-hidden="true">⏰</span> {formatPlaytime(p.playtimeTicks)}
                      </p>
                    </Card>
                  </li>
                ))}
              </ul>
            )}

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
