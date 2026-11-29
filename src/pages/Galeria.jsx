import { useState } from 'react'
import Lightbox from '../components/Lightbox.jsx'
import ErrorState from '../components/ui/ErrorState.jsx'
import Loader from '../components/ui/Loader.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import { useJson } from '../hooks/useJson.js'

export default function Galeria() {
  const { data: images, error, loading } = useJson('/data/gallery.json')
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <>
      <PageHeader
        emoji="📷"
        title="Galería"
        subtitle="Momentos y construcciones de la comunidad."
      />

      <div className="mx-auto max-w-5xl px-4 pb-20">
        {loading && <Loader />}
        {error && <ErrorState>No pudimos cargar la galería.</ErrorState>}

        {images?.length === 0 && (
          <p className="py-12 text-center text-snow/70">Aún no hay capturas. ¡Vuelve pronto!</p>
        )}

        {images?.length > 0 && (
          <ul className="grid gap-4 md:grid-cols-2">
            {images.map((img, i) => (
              <li key={img.src}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(i)}
                  aria-label={`Ampliar: ${img.title}`}
                  className="group block w-full overflow-hidden rounded-lg border border-night-600 bg-night-700 text-left shadow-block transition hover:-translate-y-0.5 hover:border-xmas-gold/70"
                >
                  <img
                    src={img.thumb ?? img.src}
                    alt=""
                    loading="lazy"
                    className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="block border-t border-night-600 px-4 py-3 font-pixel text-base">
                    {img.title}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {openIndex !== null && (
        <Lightbox
          images={images}
          index={openIndex}
          onChange={setOpenIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </>
  )
}
