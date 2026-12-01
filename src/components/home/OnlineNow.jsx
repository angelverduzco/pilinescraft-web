import { Link } from 'react-router'
import { playerPath } from '../../config.js'
import { useI18n } from '../../hooks/useI18n.js'
import PlayerAvatar from '../PlayerAvatar.jsx'
import Tooltip from '../ui/Tooltip.jsx'

const MAX_HEADS = 8

/** Jugadores conectados ahora. Solo se muestra con datos reales del servidor (no con respaldo). */
export default function OnlineNow({ status, loading }) {
  const { t } = useI18n()
  if (loading || status?.online !== true) return null

  const { online, list } = status.players
  const shown = list.slice(0, MAX_HEADS)
  const extra = Math.max(0, online - shown.length)

  return (
    <div className="mt-8 flex min-h-14 flex-col items-center gap-2">
      <p className="text-xs font-semibold tracking-wide text-snow/80 uppercase">
        {t('online.title')}
      </p>
      {online === 0 ? (
        <p className="text-sm text-snow/80">{t('online.nobody')}</p>
      ) : (
        <ul className="flex flex-wrap items-center justify-center gap-2">
          {shown.map((p) => (
            <li key={p.uuid ?? p.name}>
              <Tooltip content={p.name}>
                <Link
                  to={playerPath(p.name)}
                  aria-label={p.name}
                  className="block rounded-md border border-night-500 bg-night-950/60 p-1 transition hover:-translate-y-0.5 hover:border-xmas-gold"
                >
                  <PlayerAvatar name={p.name} uuid={p.uuid} size={32} className="size-8" />
                </Link>
              </Tooltip>
            </li>
          ))}
          {extra > 0 && (
            <li className="rounded-md bg-night-950/60 px-2 py-1 text-sm font-semibold">+{extra}</li>
          )}
        </ul>
      )}
    </div>
  )
}
