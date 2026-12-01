const COLORS = ['#e53935', '#f5b82e', '#43a047', '#e8eef7']

/**
 * Guirnalda de luces. En móvil se ocultan las impares para no saturar.
 * `bordered`: con línea inferior; sin ella sirve de separador entre secciones.
 * Las luces se colocan con `absolute`, así que `className` debe incluir `relative` o `absolute`.
 */
export default function ChristmasLights({ count = 40, bordered = true, className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`h-4 ${bordered ? 'border-b border-night-600/70' : ''} ${className}`}
    >
      <ul className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-between px-2">
        {Array.from({ length: count }, (_, i) => {
          // Rotación que mantiene los 4 colores también cuando solo se ven las pares (móvil)
          const color = COLORS[(i + Math.floor(i / 2)) % COLORS.length]
          return (
            <li
              key={i}
              className={`size-2 animate-twinkle rounded-full motion-reduce:animate-none ${
                i % 2 ? 'max-sm:hidden' : ''
              }`}
              style={{
                backgroundColor: color,
                boxShadow: `0 0 6px 1px ${color}`,
                // Desfase pseudoaleatorio estable para que no parpadeen todas a la vez
                animationDelay: `${((i * 7) % 11) * 0.17}s`,
              }}
            />
          )
        })}
      </ul>
    </div>
  )
}
