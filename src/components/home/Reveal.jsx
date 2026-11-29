import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../../lib/motion.js'

/** Hace aparecer a su contenido (fade-up) la primera vez que entra en pantalla. */
export default function Reveal({ children, className = '' }) {
  const ref = useRef(null)
  // Con movimiento reducido se muestra de entrada, sin animación
  const [shown, setShown] = useState(prefersReducedMotion)

  useEffect(() => {
    if (shown) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          observer.disconnect()
        }
      },
      { threshold: 0.12 },
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [shown])

  return (
    <div
      ref={ref}
      className={`transition duration-700 ease-out ${
        shown ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  )
}
