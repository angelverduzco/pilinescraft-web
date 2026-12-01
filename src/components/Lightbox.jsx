import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { useI18n } from '../hooks/useI18n.js'

/**
 * Vista ampliada sobre <dialog> modal: el navegador se encarga del foco, de Escape y de dejar
 * el resto de la página inerte. Se monta solo mientras está abierta.
 * `onClose` se llama siempre que el diálogo se cierra (Escape, botón X o clic fuera).
 */
export default function Lightbox({ images, index, onChange, onClose }) {
  const { t, tr, fmt } = useI18n()
  const dialogRef = useRef(null)
  const image = images[index]
  const hasMany = images.length > 1
  const title = tr(image.title)
  const description = tr(image.description)

  const go = (step) => onChange((index + step + images.length) % images.length)

  useEffect(() => {
    const dialog = dialogRef.current
    dialog.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  // Precarga las vecinas para que pasar de foto sea instantáneo
  useEffect(() => {
    if (images.length < 2) return
    for (const step of [-1, 1]) {
      new Image().src = images[(index + step + images.length) % images.length].src
    }
  }, [images, index])

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') go(-1)
    else if (e.key === 'ArrowRight') go(1)
  }

  const navButton =
    'absolute top-1/2 -translate-y-1/2 rounded-full bg-night-950/80 p-2 text-snow hover:bg-xmas-red'

  return (
    <dialog
      ref={dialogRef}
      aria-label={title}
      onClose={onClose}
      onKeyDown={onKeyDown}
      // El diálogo ocupa toda la pantalla: un clic sobre el propio <dialog> es un clic en el fondo
      onClick={(e) => e.target === dialogRef.current && dialogRef.current.close()}
      className="m-0 size-full max-h-none max-w-none bg-transparent p-4 text-snow backdrop:bg-black/90"
    >
      <div className="mx-auto flex h-full max-w-6xl flex-col items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => dialogRef.current.close()}
          aria-label={t('gallery.close')}
          className="absolute top-4 right-4 rounded-full bg-night-950/80 p-2 hover:bg-xmas-red"
        >
          <X className="size-6" />
        </button>

        <div className="relative flex min-h-0 w-full flex-1 items-center justify-center">
          <img
            key={image.src}
            src={image.src}
            alt={description ?? title}
            className="max-h-full max-w-full rounded-lg object-contain shadow-block"
          />
          {hasMany && (
            <>
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label={t('gallery.prev')}
                className={`${navButton} left-0`}
              >
                <ChevronLeft className="size-7" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label={t('gallery.next')}
                className={`${navButton} right-0`}
              >
                <ChevronRight className="size-7" />
              </button>
            </>
          )}
        </div>

        <div className="max-w-2xl text-center">
          <p className="font-pixel text-sm leading-relaxed md:text-base">{title}</p>
          {description && <p className="mt-1 text-sm text-snow/85">{description}</p>}
          <p className="text-sm text-snow/70">
            {[image.author, image.date && fmt.longDate(new Date(`${image.date}T12:00:00`))]
              .filter(Boolean)
              .join(' · ')}
            {hasMany && (
              <span aria-live="polite">
                {' '}
                · {index + 1} / {images.length}
              </span>
            )}
          </p>
        </div>
      </div>
    </dialog>
  )
}
