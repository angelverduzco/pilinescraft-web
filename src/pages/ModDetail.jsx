import { ArrowLeft, ExternalLink, ImageOff, Star } from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router'
import Card from '../components/ui/Card.jsx'
import ErrorState from '../components/ui/ErrorState.jsx'
import Loader from '../components/ui/Loader.jsx'
import { ROUTES, SITE_NAME } from '../config.js'
import { useI18n } from '../hooks/useI18n.js'
import { useJson } from '../hooks/useJson.js'

const SECTION_META = {
  crafting: { emoji: '🔨', labelKey: 'modDetail.crafting' },
  mobs: { emoji: '👾', labelKey: 'modDetail.mobs' },
  structures: { emoji: '🏰', labelKey: 'modDetail.structures' },
}

/** Imagen de un elemento; si no existe todavía, muestra un recuadro de relleno. */
function ItemImage({ src, alt }) {
  const { t } = useI18n()
  const [failed, setFailed] = useState(false)

  if (!src || failed) {
    return (
      <div className="grid aspect-video place-items-center rounded-md bg-night-800 text-snow/40">
        <div className="flex flex-col items-center gap-1 text-xs">
          <ImageOff aria-hidden="true" className="size-6" />
          {t('modDetail.imageSoon')}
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
  const { t, tr } = useI18n()
  const meta = SECTION_META[section.type]
  const title = meta ? t(meta.labelKey) : tr(section.title ?? section.type)

  return (
    <section aria-labelledby={`sec-${section.type}`} className="mt-10">
      <h2
        id={`sec-${section.type}`}
        className="font-pixel text-base leading-relaxed text-xmas-gold"
      >
        <span aria-hidden="true">{meta?.emoji ?? '📌'}</span> {title}
      </h2>
      <ul className="mt-4 grid gap-4 md:grid-cols-2">
        {section.items.map((item, i) => (
          <li key={i} className="flex">
            <Card className="w-full">
              <ItemImage src={item.image} alt={tr(item.name)} />
              <h3 className="mt-3 font-pixel text-xs leading-relaxed">{tr(item.name)}</h3>
              {item.details?.length > 0 && (
                <dl className="mt-2 space-y-1 text-sm">
                  {item.details.map((d, j) => (
                    <div key={j} className="flex gap-2">
                      <dt className="font-semibold text-xmas-green-light">{tr(d.label)}:</dt>
                      <dd className="text-snow/80">{tr(d.value)}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {item.instructions && (
                <p className="mt-2 text-sm text-snow/80">{tr(item.instructions)}</p>
              )}
            </Card>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default function ModDetail() {
  const { t, tr } = useI18n()
  const { id } = useParams()
  const index = useJson('/data/mods.json')
  const mod = index.data?.mods.find((m) => m.id === id)
  // Solo los mods con `detail: true` tienen archivo propio en /data/mods/<id>.json
  const detail = useJson(mod?.detail ? `/data/mods/${id}.json` : null)

  const back = (
    <Link
      to={ROUTES.mods}
      className="inline-flex items-center gap-1 text-sm text-snow/80 underline hover:text-xmas-gold"
    >
      <ArrowLeft className="size-4" /> {t('modDetail.back')}
    </Link>
  )

  if (index.loading) return <Loader />
  if (index.error) {
    return (
      <div className="px-4 py-16">
        <ErrorState>{t('modDetail.error')}</ErrorState>
      </div>
    )
  }
  if (!mod) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <title>{`${t('modDetail.notFoundTitle')} · ${SITE_NAME}`}</title>
        <p aria-hidden="true" className="text-5xl">
          🔍
        </p>
        <h1 className="mt-4 text-xmas-gradient font-pixel text-xl leading-snug">
          {t('modDetail.notFoundTitle')}
        </h1>
        <p className="mt-3 mb-6 text-snow/70">{t('modDetail.notFoundText')}</p>
        {back}
      </div>
    )
  }

  const categoryLabel = tr(index.data.categories.find((c) => c.id === mod.category)?.label)
  const info = detail.data
  const links = mod.links ?? []

  return (
    <div className="mx-auto max-w-4xl px-4 pt-8 pb-20">
      <title>{`${mod.name} · ${SITE_NAME}`}</title>
      {back}

      <header className="mt-6 flex flex-col items-center text-center">
        <span aria-hidden="true" className="text-6xl">
          {mod.icon}
        </span>
        <h1 className="mt-4 text-xmas-gradient font-pixel text-xl leading-snug break-words sm:text-2xl md:text-3xl">
          {mod.name}
        </h1>
        {categoryLabel && (
          <p className="mt-3 rounded-full border border-xmas-green/60 px-3 py-0.5 text-xs font-semibold text-xmas-green-light">
            {categoryLabel}
          </p>
        )}
        <p className="mt-4 max-w-2xl text-lg text-snow/85">
          {tr(info?.description ?? mod.summary)}
        </p>

        {links.length > 0 && (
          <ul
            aria-label={t('modDetail.linksLabel')}
            className="mt-5 flex flex-wrap justify-center gap-2"
          >
            {links.map((link) => (
              <li key={link.url}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-night-500 bg-night-800 px-3 py-2 text-sm font-bold text-snow transition-colors hover:border-xmas-gold hover:text-xmas-gold"
                >
                  {tr(link.label)}
                  <ExternalLink aria-hidden="true" className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        )}
      </header>

      <ul className="mx-auto mt-6 flex max-w-2xl flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
        {tr(mod.highlights).map((h) => (
          <li key={h} className="flex items-center gap-2">
            <Star aria-hidden="true" className="size-4 fill-xmas-gold text-xmas-gold" />
            {h}
          </li>
        ))}
      </ul>

      {detail.loading && <Loader />}

      {info?.sample && (
        <p className="mt-8 rounded-lg border border-xmas-gold/50 bg-xmas-gold/10 p-3 text-center text-sm text-xmas-gold-light">
          {t('modDetail.sample')}
        </p>
      )}

      {info?.sections.map((section) => (
        <Section key={section.type} section={section} />
      ))}

      {!mod.detail && (
        <p className="mt-10 rounded-lg border border-night-600 bg-night-700/60 p-6 text-center text-snow/70">
          {t('modDetail.soon')}
        </p>
      )}
    </div>
  )
}
