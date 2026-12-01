import { useState } from 'react'
import PlayerAvatar from '../components/PlayerAvatar.jsx'
import Card from '../components/ui/Card.jsx'
import ErrorState from '../components/ui/ErrorState.jsx'
import Loader from '../components/ui/Loader.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import SearchInput from '../components/ui/SearchInput.jsx'
import Tooltip from '../components/ui/Tooltip.jsx'
import UpdatedBadge from '../components/ui/UpdatedBadge.jsx'
import { playerPath } from '../config.js'
import { useI18n } from '../hooks/useI18n.js'
import { useStats } from '../hooks/useStats.js'
import { normalizeText } from '../lib/format.js'

export default function Jugadores() {
  const { t, tp, fmt } = useI18n()
  const { players, updatedAt, error, loading } = useStats()
  const [query, setQuery] = useState('')

  const q = normalizeText(query.trim())
  const visible = players.filter((p) => normalizeText(p.name).includes(q))

  return (
    <>
      <PageHeader emoji="🎅" title={t('players.title')} subtitle={t('players.subtitle')} />

      <div className="mx-auto max-w-5xl px-4 pb-20">
        {loading && <Loader />}
        {error && <ErrorState>{t('players.error')}</ErrorState>}

        {!loading && !error && (
          <>
            <UpdatedBadge updatedAt={updatedAt} className="-mt-2 mb-6" />

            <SearchInput
              value={query}
              onChange={setQuery}
              placeholder={t('players.search')}
              className="mx-auto mb-8 max-w-sm"
            />

            <p role="status" className="sr-only">
              {tp('players.count', visible.length)}
            </p>

            {visible.length === 0 ? (
              <p className="py-12 text-center text-snow/70">{t('players.none')}</p>
            ) : (
              <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                {visible.map((p) => (
                  <li key={p.uuid} className="flex">
                    <Card
                      to={playerPath(p.name)}
                      className="flex w-full flex-col items-center text-center"
                    >
                      <PlayerAvatar name={p.name} uuid={p.uuid} size={80} className="size-20" />
                      <Tooltip content={p.name} className="mt-3 flex w-full min-w-0 justify-center">
                        <p className="w-full truncate font-pixel text-[10px] leading-relaxed">
                          {p.name}
                        </p>
                      </Tooltip>
                      <p className="mt-1 text-sm text-snow/70">
                        <span aria-hidden="true">⏰</span> {fmt.playtime(p.playtimeTicks)}
                      </p>
                    </Card>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>
    </>
  )
}
