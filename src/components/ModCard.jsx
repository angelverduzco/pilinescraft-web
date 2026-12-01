import { ExternalLink, Star } from 'lucide-react'
import { Link } from 'react-router'
import { modPath } from '../config.js'
import { useI18n } from '../hooks/useI18n.js'

/**
 * Tarjeta de un mod (icono, nombre, categoría, resumen, características y enlaces externos).
 * Toda la tarjeta lleva a la página del mod mediante un "stretched link" (el enlace del título
 * se extiende con ::after) para poder tener además enlaces externos dentro sin anidar <a>.
 */
export default function ModCard({ mod, categoryLabel, as: Heading = 'h2' }) {
  const { tr } = useI18n()
  const links = mod.links ?? []

  return (
    <div className="relative flex h-full w-full flex-col rounded-lg border border-night-600 bg-night-700 p-5 shadow-block transition hover:-translate-y-0.5 hover:border-xmas-gold/70 hover:bg-night-600">
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="text-4xl">
          {mod.icon}
        </span>
        <div className="min-w-0">
          <Heading className="font-pixel text-sm leading-snug">
            <Link to={modPath(mod.id)} className="after:absolute after:inset-0 after:content-['']">
              {mod.name}
            </Link>
          </Heading>
          {categoryLabel && (
            <p className="mt-1 text-xs font-semibold text-xmas-green-light">{categoryLabel}</p>
          )}
        </div>
      </div>
      <p className="mt-3 text-sm text-snow/80">{tr(mod.summary)}</p>
      <ul className="mt-3 space-y-1.5 text-sm">
        {tr(mod.highlights).map((h) => (
          <li key={h} className="flex items-start gap-2">
            <Star
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 fill-xmas-gold text-xmas-gold"
            />
            {h}
          </li>
        ))}
      </ul>

      {links.length > 0 && (
        // z-10 los coloca por encima del enlace extendido de la tarjeta
        <ul className="relative z-10 mt-auto flex flex-wrap gap-2 pt-4">
          {links.map((link) => (
            <li key={link.url}>
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-night-500 bg-night-800 px-2.5 py-1.5 text-xs font-bold text-snow transition-colors hover:border-xmas-gold hover:text-xmas-gold"
              >
                {tr(link.label)}
                <ExternalLink aria-hidden="true" className="size-3.5" />
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
