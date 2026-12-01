import { ROUTES } from '../../config.js'
import { useI18n } from '../../hooks/useI18n.js'
import { useJson } from '../../hooks/useJson.js'
import ModCard from '../ModCard.jsx'
import Button from '../ui/Button.jsx'

const FEATURED = 3

/** Tres mods destacados: primero los navideños, y luego los demás hasta completar. */
export default function ModsPreview() {
  const { t, tr } = useI18n()
  const { data, error, loading } = useJson('/data/mods.json')

  if (error) return null
  if (loading) return <div aria-hidden="true" className="h-96" />

  const { mods, categories } = data
  const featured = [
    ...mods.filter((m) => m.category === 'christmas'),
    ...mods.filter((m) => m.category !== 'christmas'),
  ].slice(0, FEATURED)
  const labelOf = (id) => tr(categories.find((c) => c.id === id)?.label)

  return (
    <section aria-labelledby="featured-mods" className="mx-auto max-w-6xl px-4 py-16">
      <h2
        id="featured-mods"
        className="text-center font-pixel text-lg leading-relaxed text-xmas-gold md:text-2xl"
      >
        <span aria-hidden="true">🎁</span> {t('featuredMods.title')}
      </h2>
      <p className="mt-3 text-center text-snow/80">{t('featuredMods.subtitle')}</p>

      <ul className="mt-8 grid gap-4 md:grid-cols-3">
        {featured.map((mod) => (
          <li key={mod.id} className="flex">
            <ModCard mod={mod} categoryLabel={labelOf(mod.category)} as="h3" />
          </li>
        ))}
      </ul>

      <div className="mt-8 text-center">
        <Button to={ROUTES.mods} variant="outline">
          {t('featuredMods.seeAll', { count: mods.length })}
        </Button>
      </div>
    </section>
  )
}
