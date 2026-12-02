import { useEffect, useMemo, useState } from 'react'
import { useJson } from '../../hooks/useJson.js'
import { prefersReducedMotion } from '../../lib/motion.js'

const ROTATE_MS = 8000
// Imagen de respaldo si gallery.json no carga (también es la de Open Graph en index.html)
const FALLBACK = '/img/hero/hero.jpeg'

/** Carga una imagen en segundo plano; resuelve aunque falle (para no quedarse esperando). */
const preload = (src) =>
  new Promise((resolve) => {
    const img = new Image()
    img.onload = img.onerror = () => resolve()
    img.src = src
  })

/**
 * Fondo del hero: recorre las fotos de la galería con un fundido suave. Cada foto se descarga
 * antes de mostrarse (así nunca aparece el fondo vacío) y solo hay dos capas en pantalla.
 * Con movimiento reducido se queda en la primera foto.
 */
export default function HeroBackground() {
  const { data: gallery, error } = useJson('/data/gallery.json')
  const [{ current, previous }, setSlides] = useState({ current: 0, previous: null })

  const sources = useMemo(() => {
    if (error) return [FALLBACK]
    return (gallery ?? []).map((image) => image.src)
  }, [gallery, error])

  const total = sources.length
  const rotates = total > 1 && !prefersReducedMotion()

  useEffect(() => {
    if (!rotates) return
    let cancelled = false
    let timer = 0

    const schedule = () => {
      timer = setTimeout(async () => {
        // Con la pestaña oculta no se rota: se vuelve a intentar más tarde
        if (document.hidden) return schedule()
        const next = (current + 1) % total
        await preload(sources[next])
        if (!cancelled) setSlides({ current: next, previous: current })
      }, ROTATE_MS)
    }

    schedule()
    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [rotates, total, sources, current])

  // La capa anterior queda debajo mientras la nueva aparece encima (fundido con CSS)
  const layers = [previous, current].filter((i) => i !== null && sources[i])

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {layers.map((i) => (
        <div
          key={sources[i]}
          className={`absolute inset-0 bg-cover bg-center ${
            i === current ? 'animate-hero-in motion-reduce:animate-none' : ''
          }`}
          style={{ backgroundImage: `url("${sources[i]}")` }}
        />
      ))}
    </div>
  )
}
