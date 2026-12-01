import { useEffect, useRef, useState } from 'react'
import { useI18n } from '../../hooks/useI18n.js'
import { prefersReducedMotion } from '../../lib/motion.js'

/** Número que sube de 0 al valor cuando entra en pantalla. Con movimiento reducido, sin animar. */
export default function CountUp({ value, duration = 1200 }) {
  const { fmt } = useI18n()
  const ref = useRef(null)
  const from = useRef(0)
  const [visible, setVisible] = useState(false)
  const [display, setDisplay] = useState(0)
  const reduced = prefersReducedMotion()

  useEffect(() => {
    if (reduced) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 },
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [reduced])

  // Anima desde el valor mostrado hasta el nuevo; si `value` cambia (p. ej. al refrescar), continúa
  useEffect(() => {
    if (reduced || !visible) return
    const start = performance.now()
    const origin = from.current
    let frame = 0
    const tick = (now) => {
      const progress = Math.min(1, Math.max(0, (now - start) / duration))
      const eased = 1 - (1 - progress) ** 3
      from.current = origin + (value - origin) * eased
      setDisplay(from.current)
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [value, visible, duration, reduced])

  return <span ref={ref}>{fmt.number(reduced ? value : display)}</span>
}
