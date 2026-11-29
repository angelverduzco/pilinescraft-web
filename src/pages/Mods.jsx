import { useSearchParams } from 'react-router'
import ModCard from '../components/ModCard.jsx'
import ErrorState from '../components/ui/ErrorState.jsx'
import FilterChips from '../components/ui/FilterChips.jsx'
import Loader from '../components/ui/Loader.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import SearchInput from '../components/ui/SearchInput.jsx'
import { useJson } from '../hooks/useJson.js'
import { normalizeText as normalize } from '../lib/format.js'

export default function Mods() {
  const { data, error, loading } = useJson('/data/mods.json')
  const [params, setParams] = useSearchParams()

  const query = params.get('q') ?? ''
  const category = params.get('cat') ?? 'todos'

  // Los filtros viven en la URL (?cat=&q=) para poder compartir un enlace filtrado
  const update = (key, value) => {
    const next = new URLSearchParams(params)
    if (value && value !== 'todos') next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  const categories = data?.categories ?? []
  const activeCategory = categories.some((c) => c.id === category) ? category : 'todos'
  const labelOf = (id) => categories.find((c) => c.id === id)?.label ?? id

  const q = normalize(query.trim())
  const mods = (data?.mods ?? []).filter((mod) => {
    if (activeCategory !== 'todos' && mod.category !== activeCategory) return false
    if (!q) return true
    return normalize([mod.name, mod.summary, ...mod.highlights].join(' ')).includes(q)
  })

  return (
    <>
      <PageHeader emoji="🎁" title="Mods" subtitle="Todo lo que trae la instancia oficial." />

      <div className="mx-auto max-w-6xl px-4 pb-20">
        {loading && <Loader />}
        {error && <ErrorState>No pudimos cargar la lista de mods.</ErrorState>}

        {data && (
          <>
            <div className="mx-auto mb-8 flex max-w-4xl flex-col gap-3 md:flex-row md:items-center">
              <SearchInput
                value={query}
                onChange={(v) => update('q', v)}
                placeholder="Buscar mod o característica…"
                className="md:w-72"
              />
              <FilterChips
                label="Categoría"
                value={activeCategory}
                onChange={(id) => update('cat', id)}
                options={[{ id: 'todos', label: 'Todos' }, ...categories]}
              />
            </div>

            <p role="status" className="sr-only">
              {mods.length} {mods.length === 1 ? 'mod encontrado' : 'mods encontrados'}
            </p>

            {mods.length === 0 ? (
              <p className="py-12 text-center text-snow/70">
                No hay mods que coincidan con tu búsqueda.
              </p>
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
