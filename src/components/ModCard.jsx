import { Star } from 'lucide-react'
import Card from './ui/Card.jsx'

/** Tarjeta de un mod (icono, nombre, categoría, resumen y características). Enlaza a su página. */
export default function ModCard({ mod, categoryLabel, as: Heading = 'h2' }) {
  return (
    <Card to={`/mods/${mod.id}`} className="flex h-full w-full flex-col">
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="text-4xl">
          {mod.icon}
        </span>
        <div className="min-w-0">
          <Heading className="font-pixel text-xl leading-tight">{mod.name}</Heading>
          {categoryLabel && (
            <p className="text-xs font-semibold text-xmas-green-light">{categoryLabel}</p>
          )}
        </div>
      </div>
      <p className="mt-3 text-sm text-snow/80">{mod.summary}</p>
      <ul className="mt-3 space-y-1.5 text-sm">
        {mod.highlights.map((h) => (
          <li key={h} className="flex items-start gap-2">
            <Star
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 fill-xmas-gold text-xmas-gold"
            />
            {h}
          </li>
        ))}
      </ul>
    </Card>
  )
}
