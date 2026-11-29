import { useJson } from '../../hooks/useJson.js'
import ModCard from '../ModCard.jsx'
import Button from '../ui/Button.jsx'

const FEATURED = 3

/** Tres mods destacados: primero los navideños, y luego los demás hasta completar. */
export default function ModsPreview() {
  const { data, error, loading } = useJson('/data/mods.json')

  if (error) return null
  if (loading) return <div aria-hidden="true" className="h-96" />

  const { mods, categories } = data
  const featured = [
    ...mods.filter((m) => m.category === 'navidad'),
    ...mods.filter((m) => m.category !== 'navidad'),
  ].slice(0, FEATURED)
  const labelOf = (id) => categories.find((c) => c.id === id)?.label

  return (
    <section aria-labelledby="mods-destacados" className="mx-auto max-w-6xl px-4 py-16">
      <h2
        id="mods-destacados"
        className="text-center font-pixel text-3xl text-xmas-gold md:text-4xl"
      >
        <span aria-hidden="true">🎁</span> Mods destacados
      </h2>
      <p className="mt-2 text-center text-snow/80">Parte de lo que trae la instancia oficial.</p>

      <ul className="mt-8 grid gap-4 md:grid-cols-3">
        {featured.map((mod) => (
          <li key={mod.id} className="flex">
            <ModCard mod={mod} categoryLabel={labelOf(mod.category)} as="h3" />
          </li>
        ))}
      </ul>

      <div className="mt-8 text-center">
        <Button to="/mods" variant="outline">
          Ver los {mods.length} mods
        </Button>
      </div>
    </section>
  )
}
