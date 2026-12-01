import { TriangleAlert } from 'lucide-react'
import { Link } from 'react-router'
import PlayerAvatar from '../components/PlayerAvatar.jsx'
import Card from '../components/ui/Card.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import StatusPill from '../components/ui/StatusPill.jsx'
import UpdatedBadge from '../components/ui/UpdatedBadge.jsx'
import { playerPath, STATUS } from '../config.js'
import { useI18n } from '../hooks/useI18n.js'
import { useServerStatus } from '../hooks/useServerStatus.js'

function Stat({ label, value }) {
  return (
    <Card>
      <p className="text-sm text-snow/70">{label}</p>
      <p className="mt-2 font-pixel text-xl leading-snug text-snow">{value}</p>
    </Card>
  )
}

export default function Estado() {
  const { t } = useI18n()
  const { status, source, updatedAt, loading } = useServerStatus()
  const live = source === 'live'
  const players = status?.players

  return (
    <>
      <PageHeader emoji="📡" title={t('status.title')} />

      <div className="mx-auto max-w-3xl space-y-4 px-4 pb-20">
        {/* Cuándo se actualizó el estado: arriba del todo para que se vea enseguida */}
        <UpdatedBadge updatedAt={updatedAt} stale={source === 'stale'} className="-mt-2 mb-2" />

        {!loading && !live && (
          <p
            role="alert"
            className="flex items-start gap-3 rounded-lg border border-xmas-gold/50 bg-xmas-gold/10 p-4 text-sm text-xmas-gold-light"
          >
            <TriangleAlert className="mt-0.5 size-5 shrink-0" />
            <span>{source === 'stale' ? t('status.alertStale') : t('status.alertError')}</span>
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

        <div className="grid gap-4 sm:grid-cols-2">
          <Stat
            label={t('status.players')}
            value={live && players ? `${players.online}/${players.max || '?'}` : '—'}
          />
          <Stat label={t('status.version')} value={status?.version ?? '—'} />
        </div>

        <Card>
          <h2 className="font-pixel text-sm leading-relaxed text-xmas-gold">
            <span aria-hidden="true">🎅</span> {t('status.onlineNow')}
          </h2>
          {live && players?.list.length > 0 ? (
            <ul className="mt-4 flex flex-wrap gap-3">
              {players.list.map((p) => (
                <li key={p.uuid ?? p.name}>
                  <Link
                    to={playerPath(p.name)}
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
                ? t('common.loading')
                : !live
                  ? t('status.noData')
                  : players?.online > 0
                    ? t('status.hiddenList')
                    : t('status.nobody')}
            </p>
          )}
        </Card>

        {live && (
          <p className="text-center text-xs text-snow/50">
            {t('status.auto', { minutes: STATUS.publishEveryMs / 60_000 })}
          </p>
        )}
      </div>
    </>
  )
}
