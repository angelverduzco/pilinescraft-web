import { SITE_NAME } from '../../config.js'

/** Encabezado de sección: emoji, título pixel en degradado y subtítulo. También fija el <title>. */
export default function PageHeader({ emoji, title, subtitle }) {
  return (
    <header className="px-4 pt-12 pb-8 text-center md:pt-16">
      <title>{`${title} · ${SITE_NAME}`}</title>
      {emoji && (
        <div aria-hidden="true" className="mb-3 text-5xl">
          {emoji}
        </div>
      )}
      <h1 className="text-xmas-gradient font-pixel text-xl leading-snug break-words sm:text-2xl md:text-4xl">
        {title}
      </h1>
      {subtitle && <p className="mt-4 text-snow/80 md:text-lg">{subtitle}</p>}
    </header>
  )
}
