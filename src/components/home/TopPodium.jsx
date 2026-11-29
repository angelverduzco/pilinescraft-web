import { Link } from 'react-router'
import { formatPlaytime } from '../../lib/format.js'
import { rank } from '../../lib/leaderboards.js'
import PlayerAvatar from '../PlayerAvatar.jsx'
import Button from '../ui/Button.jsx'

// El orden visual en escritorio es 2.º · 1.º · 3.º; en móvil se apila 1.º, 2.º, 3.º
const PLACES = [
  { medal: '🥇', label: '1.º', step: 'bg-xmas-gold md:h-28', order: 'order-1 md:order-2' },
  { medal: '🥈', label: '2.º', step: 'bg-[#c0c8d4] md:h-20', order: 'order-2 md:order-1' },
  { medal: '🥉', label: '3.º', step: 'bg-[#b87333] md:h-14', order: 'order-3' },
]

/** Podio con los 3 jugadores de más horas. */
export default function TopPodium({ players }) {
  const top = rank(players, 'playtimeTicks', 3)
  if (top.length === 0) return null

  return (
    <section aria-labelledby="podio" className="mx-auto max-w-4xl px-4 py-16 text-center">
      <h2 id="podio" className="font-pixel text-3xl text-xmas-gold md:text-4xl">
        <span aria-hidden="true">🏆</span> Podio del servidor
      </h2>
      <p className="mt-2 text-snow/80">Los jugadores con más horas de juego.</p>

      <ol className="mt-10 flex flex-col items-center gap-8 md:flex-row md:items-end md:justify-center md:gap-4">
        {top.map((p, i) => {
          const place = PLACES[i]
          return (
            <li
              key={p.uuid}
              className={`flex w-full max-w-60 flex-col items-center ${place.order}`}
            >
              <Link
                to={`/jugadores/${encodeURIComponent(p.name)}`}
                className="group flex flex-col items-center"
              >
                <PlayerAvatar
                  name={p.name}
                  uuid={p.uuid}
                  type="full"
                  size={160}
                  className="h-40 w-auto transition-transform group-hover:-translate-y-1"
                />
                <span className="mt-2 max-w-full truncate font-pixel text-lg">{p.name}</span>
                <span className="text-sm text-snow/75">{formatPlaytime(p.playtimeTicks)}</span>
              </Link>
              <div
                className={`mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-t-md font-pixel text-xl text-night-950 shadow-block ${place.step}`}
              >
                <span aria-hidden="true">{place.medal}</span>
                <span>
                  <span className="sr-only">Puesto </span>
                  {place.label}
                </span>
              </div>
            </li>
          )
        })}
      </ol>

      <div className="mt-10">
        <Button to="/tops" variant="outline">
          Ver todos los rankings
        </Button>
      </div>
    </section>
  )
}
