import { ArrowLeft, ImageOff, Star } from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router'
import Card from '../components/ui/Card.jsx'
import ErrorState from '../components/ui/ErrorState.jsx'
import Loader from '../components/ui/Loader.jsx'
import { SITE_NAME } from '../config.js'
import { useJson } from '../hooks/useJson.js'

const SECTION_META = {
  crafteos: { emoji: '🔨', title: 'Crafteos' },
  mobs: { emoji: '👾', title: 'Mobs' },
  estructuras: { emoji: '🏰', title: 'Estructuras' },
}

/** Imagen de un elemento; si no existe todavía, muestra un recuadro de relleno. */
function ItemImage({ src, alt }) {
  const [failed, setFailed] = useState(false)

  if (!src || failed) {
    return (
      <div className="grid aspect-video place-items-center rounded-md bg-night-800 text-snow/40">
        <div className="flex flex-col items-center gap-1 text-xs">
          <ImageOff aria-hidden="true" className="size-6" />
          Imagen próximamente
        </div>
      </div>
    )
  }
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className="aspect-video w-full rounded-md bg-night-800 object-cover"
    />
  )
}

function Section({ section }) {
  const meta = SECTION_META[section.type] ?? { emoji: '📌', title: section.title ?? section.type }
  return (
    <section aria-labelledby={`sec-${section.type}`} className="mt-10">
      <h2 id={`sec-${section.type}`} className="font-pixel text-2xl text-xmas-gold">
        <span aria-hidden="true">{meta.emoji}</span> {meta.title}
      </h2>
      <ul className="mt-4 grid gap-4 md:grid-cols-2">
        {section.items.map((item) => (
          <li key={item.name} className="flex">
            <Card className="w-full">
              <ItemImage src={item.image} alt={item.name} />
              <h3 className="mt-3 font-pixel text-lg">{item.name}</h3>
              {item.details?.length > 0 && (
                <dl className="mt-2 space-y-1 text-sm">
                  {item.details.map((d) => (
                    <div key={d.label} className="flex gap-2">
                      <dt className="font-semibold text-xmas-green-light">{d.label}:</dt>
                      <dd className="text-snow/80">{d.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {item.instructions && (
                <p className="mt-2 text-sm text-snow/80">{item.instructions}</p>
              )}
            </Card>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default function ModDetail() {
  const { id } = useParams()
  const index = useJson('/data/mods.json')
  const mod = index.data?.mods.find((m) => m.id === id)
  // Solo los mods con `detail: true` tienen archivo propio en /data/mods/<id>.json
  const detail = useJson(mod?.detail ? `/data/mods/${id}.json` : null)

  const back = (
    <Link
      to="/mods"
      className="inline-flex items-center gap-1 text-sm text-snow/80 underline hover:text-xmas-gold"
    >
      <ArrowLeft className="size-4" /> Todos los mods
    </Link>
  )

  if (index.loading) return <Loader />
  if (index.error) {
    return (
      <div className="px-4 py-16">
        <ErrorState>No pudimos cargar la información del mod.</ErrorState>
      </div>
    )
  }
  if (!mod) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <title>{`Mod no encontrado · ${SITE_NAME}`}</title>
        <p aria-hidden="true" className="text-5xl">
          🔍
        </p>
        <h1 className="mt-3 text-xmas-gradient font-pixel text-3xl">Mod no encontrado</h1>
        <p className="mt-2 mb-6 text-snow/70">
          No existe ningún mod con ese nombre en el servidor.
        </p>
        {back}
      </div>
    )
  }

  const categoryLabel = index.data.categories.find((c) => c.id === mod.category)?.label
  const info = detail.data

  return (
    <div className="mx-auto max-w-4xl px-4 pt-8 pb-20">
      <title>{`${mod.name} · ${SITE_NAME}`}</title>
      {back}

      <header className="mt-6 flex flex-col items-center text-center">
        <span aria-hidden="true" className="text-6xl">
          {mod.icon}
        </span>
        <h1 className="mt-3 text-xmas-gradient font-pixel text-4xl md:text-5xl">{mod.name}</h1>
        {categoryLabel && (
          <p className="mt-2 rounded-full border border-xmas-green/60 px-3 py-0.5 text-xs font-semibold text-xmas-green-light">
            {categoryLabel}
          </p>
        )}
        <p className="mt-4 max-w-2xl text-lg text-snow/85">{info?.description ?? mod.summary}</p>
      </header>

      <ul className="mx-auto mt-6 flex max-w-2xl flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
        {mod.highlights.map((h) => (
          <li key={h} className="flex items-center gap-2">
            <Star aria-hidden="true" className="size-4 fill-xmas-gold text-xmas-gold" />
            {h}
          </li>
        ))}
      </ul>

      {detail.loading && <Loader />}

      {info?.sample && (
        <p className="mt-8 rounded-lg border border-xmas-gold/50 bg-xmas-gold/10 p-3 text-center text-sm text-xmas-gold-light">
          Contenido de ejemplo para probar el diseño; los datos reales llegarán pronto.
        </p>
      )}

      {info?.sections.map((section) => (
        <Section key={section.type} section={section} />
      ))}

      {!mod.detail && (
        <p className="mt-10 rounded-lg border border-night-600 bg-night-700/60 p-6 text-center text-snow/70">
          Los crafteos, mobs y estructuras de este mod llegarán pronto.
        </p>
      )}
    </div>
  )
}
