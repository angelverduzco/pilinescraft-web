import { useEffect, useRef } from 'react'

const MAX_FLAKES = 140
const AREA_PER_FLAKE = 14000 // px² por copo

/** Nieve de píxeles cuadrados sobre un canvas fijo. Se desactiva con prefers-reduced-motion. */
export default function Snow() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motion.matches) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let width = 0
    let height = 0
    let flakes = []
    let frame = 0

    const makeFlake = (y) => ({
      x: Math.random() * width,
      y: y ?? Math.random() * height,
      size: Math.random() < 0.7 ? 2 : Math.random() < 0.8 ? 3 : 4,
      speed: 0.3 + Math.random() * 0.7,
      drift: Math.random() * Math.PI * 2,
      alpha: 0.4 + Math.random() * 0.6,
    })

    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const target = Math.min(MAX_FLAKES, Math.round((width * height) / AREA_PER_FLAKE))
      flakes = Array.from({ length: target }, (_, i) => flakes[i] ?? makeFlake())
    }

    const tick = () => {
      ctx.clearRect(0, 0, width, height)
      for (const f of flakes) {
        f.y += f.speed
        f.drift += 0.01
        f.x += Math.sin(f.drift) * 0.3
        if (f.y > height) Object.assign(f, makeFlake(-f.size))
        ctx.fillStyle = `rgba(232, 238, 247, ${f.alpha})`
        ctx.fillRect(Math.round(f.x), Math.round(f.y), f.size, f.size)
      }
      frame = requestAnimationFrame(tick)
    }

    resize()
    frame = requestAnimationFrame(tick)
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 size-full"
    />
  )
}
