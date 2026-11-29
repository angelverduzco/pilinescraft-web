/** True si el usuario pidió reducir el movimiento (ajuste del sistema operativo). */
export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
