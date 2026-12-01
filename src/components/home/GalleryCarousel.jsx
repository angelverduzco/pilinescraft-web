import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { ROUTES } from '../../config.js'
import { useI18n } from '../../hooks/useI18n.js'
import { useJson } from '../../hooks/useJson.js'
import { prefersReducedMotion } from '../../lib/motion.js'
import Lightbox from '../Lightbox.jsx'
import Button from '../ui/Button.jsx'

const INTERVAL_MS = 5000
const SWIPE_PX = 40

const arrowClass =
  'absolute top-1/2 z-10 -translate-y-1/2 rounded-full bg-night-950/80 p-2 text-snow hover:bg-xmas-red'

/** Carrusel con las capturas de la galería: automático, con flechas, puntos, deslizar y lightbox. */
export default function GalleryCarousel() {
  const { t, tr } = useI18n()
  const { data: images, error, loading } = useJson('/data/gallery.json')
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(() => !prefersReducedMotion())
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [lightbox, setLightbox] = useState(null)
  const swipe = useRef({ startX: 0, swiped: false })

  const count = images?.length ?? 0
  const running = playing && !hovered && !focused && lightbox === null && count > 1

  // El temporizador se reinicia en cada cambio de foto (también al navegar a mano)
  useEffect(() => {
    if (!running) return
    const id = setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % count)
    }, INTERVAL_MS)
    return () => clearInterval(id)
  }, [running, count, index])

  if (error || (!loading && count === 0)) return null
  if (loading) return <div aria-hidden="true" className="h-96" />

  const go = (step) => setIndex((i) => (i + step + count) % count)

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') go(-1)
    else if (e.key === 'ArrowRight') go(1)
  }

  const onPointerUp = (e) => {
    const dx = e.clientX - swipe.current.startX
    if (Math.abs(dx) > SWIPE_PX) {
      swipe.current.swiped = true // evita que el gesto cuente además como clic para ampliar
      go(dx < 0 ? 1 : -1)
    }
  }

  const open = (i) => {
    if (swipe.current.swiped) {
      swipe.current.swiped = false
      return
    }
    setLightbox(i)
  }

  return (
    <section aria-labelledby="gallery-home" className="mx-auto max-w-5xl px-4 py-16">
      <h2
        id="gallery-home"
        className="text-center font-pixel text-lg leading-relaxed text-xmas-gold md:text-2xl"
      >
        <span aria-hidden="true">📷</span> {t('gallery.homeTitle')}
      </h2>
      <p className="mt-3 text-center text-snow/80">{t('gallery.subtitle')}</p>

      <div
        role="group"
        aria-roledescription={t('gallery.carouselRole')}
        aria-label={t('gallery.carouselLabel')}
        className="mt-8"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setFocused(true)}
        onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setFocused(false)}
        onKeyDown={onKeyDown}
        onPointerDown={(e) => (swipe.current = { startX: e.clientX, swiped: false })}
        onPointerUp={onPointerUp}
      >
        <div
          aria-live={running ? 'off' : 'polite'}
          className="relative aspect-video touch-pan-y overflow-hidden rounded-lg border border-night-600 bg-night-800 shadow-block"
        >
          {images.map((img, i) => (
            <div
              key={img.src}
              role="group"
              aria-roledescription={t('gallery.slideRole')}
              aria-label={t('gallery.slideOf', { n: i + 1, total: count })}
              inert={i !== index}
              className={`absolute inset-0 transition-opacity duration-700 ${
                i === index ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <button
                type="button"
                onClick={() => open(i)}
                aria-label={t('gallery.enlarge', { title: tr(img.title) })}
                className="block size-full"
              >
                <img
                  src={img.thumb ?? img.src}
                  alt=""
                  loading={i === 0 ? 'eager' : 'lazy'}
                  draggable={false}
                  className="size-full object-cover"
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night-950/90 via-night-950/60 to-transparent p-4 pt-14 text-left">
                  <span className="block font-pixel text-xs leading-relaxed md:text-sm">
                    {tr(img.title)}
                  </span>
                  {img.description && (
                    <span className="mt-1 line-clamp-2 hidden text-sm text-snow/85 sm:block">
                      {tr(img.description)}
                    </span>
                  )}
                </span>
              </button>
            </div>
          ))}

          {count > 1 && (
            <>
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label={t('gallery.prev')}
                className={`${arrowClass} left-3`}
              >
                <ChevronLeft className="size-6" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label={t('gallery.next')}
                className={`${arrowClass} right-3`}
              >
                <ChevronRight className="size-6" />
              </button>
            </>
          )}
        </div>

        {count > 1 && (
          <div className="mt-3 flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? t('gallery.pause') : t('gallery.play')}
              className="rounded-full p-1.5 text-snow/80 hover:bg-white/10 hover:text-white"
            >
              {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
            </button>
            <ul className="flex items-center">
              {images.map((img, i) => (
                <li key={img.src}>
                  <button
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={t('gallery.goTo', { n: i + 1 })}
                    aria-current={i === index}
                    className="group p-1.5"
                  >
                    <span
                      className={`block size-2.5 rounded-full transition-colors ${
                        i === index ? 'bg-xmas-gold' : 'bg-night-500 group-hover:bg-snow/60'
                      }`}
                    />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="mt-6 text-center">
        <Button to={ROUTES.gallery} variant="outline">
          {t('gallery.seeFull')}
        </Button>
      </div>

      {lightbox !== null && (
        <Lightbox
          images={images}
          index={lightbox}
          onChange={setLightbox}
          onClose={() => setLightbox(null)}
        />
      )}
    </section>
  )
}
