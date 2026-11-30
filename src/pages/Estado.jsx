import { TriangleAlert } from 'lucide-react'
import { Link } from 'react-router'
import PlayerAvatar from '../components/PlayerAvatar.jsx'
import Card from '../components/ui/Card.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import StatusPill from '../components/ui/StatusPill.jsx'
import { STATUS } from '../config.js'
import { useServerStatus } from '../hooks/useServerStatus.js'

const dateFormat = new Intl.DateTimeFormat('es', { dateStyle: 'short', timeStyle: 'medium' })
const timeFormat = new Intl.DateTimeFormat('es', { timeStyle: 'medium' })

function Stat({ label, value }) {
  return (
    <Card>
      <p className="text-sm text-snow/70">{label}</p>
      <p className="mt-1 font-pixel text-3xl text-snow">{value}</p>
    </Card>
  )
}

export default function Estado() {
  const { status, source, updatedAt, loading } = useServerStatus()
  const live = source === 'live'
  const players = status?.players

  return (
    <>
      <PageHeader emoji="📡" title="Estado del servidor" />

      <div className="mx-auto max-w-3xl space-y-4 px-4 pb-20">
        {!loading && !live && (
          <p
            role="alert"
            className="flex items-start gap-3 rounded-lg border border-xmas-gold/50 bg-xmas-gold/10 p-4 text-sm text-xmas-gold-light"
          >
            <TriangleAlert className="mt-0.5 size-5 shrink-0" />
            <span>
              {source === 'stale'
                ? `Los datos del servidor están desactualizados${
                    updatedAt ? ` (último dato: ${dateFormat.format(updatedAt)})` : ''
                  }. El estado real puede ser distinto.`
                : 'No se pudo cargar el estado del servidor.'}
            </span>
          </p>
        )}

        <Card className="flex flex-col items-center gap-5 py-8">
          <StatusPill status={status} loading={loading} />
          {status?.motd && (
            <p className="rounded-md bg-white/5 px-4 py-2 text-center text-snow/90">
              <span aria-hidden="true">📢</span> {status.motd}
            </p>
          )}
        </Card>

        <div className="grid gap-4 sm:grid-cols-3">
          <Stat
            label="Jugadores"
            value={live && players ? `${players.online}/${players.max || '?'}` : '—'}
          />
          <Stat label="Versión" value={status?.version ?? '—'} />
          <Stat label="Actualizado" value={updatedAt ? timeFormat.format(updatedAt) : '—'} />
        </div>

        <Card>
          <h2 className="font-pixel text-xl text-xmas-gold">
            <span aria-hidden="true">🎅</span> Conectados ahora
          </h2>
          {live && players?.list.length > 0 ? (
            <ul className="mt-4 flex flex-wrap gap-3">
              {players.list.map((p) => (
                <li key={p.uuid ?? p.name}>
                  <Link
                    to={`/jugadores/${encodeURIComponent(p.name)}`}
                    className="flex items-center gap-2 rounded-md bg-night-800 px-3 py-2 hover:bg-night-600"
                  >
                    <PlayerAvatar name={p.name} uuid={p.uuid} size={24} />
                    <span className="font-semibold">{p.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-snow/70">
              {loading
                ? 'Cargando…'
                : !live
                  ? 'Sin datos de jugadores por ahora.'
                  : players?.online > 0
                    ? 'El servidor no comparte la lista de jugadores conectados.'
                    : 'No hay jugadores conectados en este momento.'}
            </p>
          )}
        </Card>

        {live && (
          <p className="text-center text-xs text-snow/50">
            {`El estado se actualiza automáticamente cada ${STATUS.publishEveryMs / 60_000} minutos.`}
          </p>
        )}
      </div>
    </>
  )
}
