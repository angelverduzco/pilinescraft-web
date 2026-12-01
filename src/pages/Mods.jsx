import { useSearchParams } from 'react-router'
import ModCard from '../components/ModCard.jsx'
import ErrorState from '../components/ui/ErrorState.jsx'
import Loader from '../components/ui/Loader.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import SearchInput from '../components/ui/SearchInput.jsx'
import { useI18n } from '../hooks/useI18n.js'
import { useJson } from '../hooks/useJson.js'
import { normalizeText as normalize } from '../lib/format.js'

export default function Mods() {
  const { t, tp, tr } = useI18n()
  const { data, error, loading } = useJson('/data/mods.json')
  const [params, setParams] = useSearchParams()

  // La búsqueda vive en la URL (?q=) para poder compartir un enlace filtrado
  const query = params.get('q') ?? ''
  const setQuery = (value) => {
    const next = new URLSearchParams(params)
    if (value) next.set('q', value)
    else next.delete('q')
    setParams(next, { replace: true })
  }

  const categories = data?.categories ?? []
  const labelOf = (id) => tr(categories.find((c) => c.id === id)?.label) ?? id

  const q = normalize(query.trim())
  const mods = (data?.mods ?? []).filter(
    (mod) =>
      !q || normalize([mod.name, tr(mod.summary), ...tr(mod.highlights)].join(' ')).includes(q),
  )

  return (
    <>
      <PageHeader emoji="🎁" title={t('mods.title')} subtitle={t('mods.subtitle')} />

      <div className="mx-auto max-w-6xl px-4 pb-20">
        {loading && <Loader />}
        {error && <ErrorState>{t('mods.error')}</ErrorState>}

        {data && (
          <>
            <SearchInput
              value={query}
              onChange={setQuery}
              placeholder={t('mods.search')}
              className="mx-auto mb-8 max-w-md"
            />

            <p role="status" className="sr-only">
              {tp('mods.found', mods.length)}
            </p>

            {mods.length === 0 ? (
              <p className="py-12 text-center text-snow/70">{t('mods.none')}</p>
            ) : (
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {mods.map((mod) => (
                  <li key={mod.id} className="flex">
                    <ModCard mod={mod} categoryLabel={labelOf(mod.category)} />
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
