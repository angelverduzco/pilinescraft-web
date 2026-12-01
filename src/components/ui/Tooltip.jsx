import { cloneElement, isValidElement, useId } from 'react'

// Esquinas "recortadas" estilo píxel (2 px), como los tooltips de ítems de Minecraft
const NOTCHED =
  '[clip-path:polygon(0_2px,2px_2px,2px_0,calc(100%-2px)_0,calc(100%-2px)_2px,100%_2px,100%_calc(100%-2px),calc(100%-2px)_calc(100%-2px),calc(100%-2px)_100%,2px_100%,2px_calc(100%-2px),0_calc(100%-2px))]'

/**
 * Tooltip con estética de ítem de Minecraft en versión navideña: fondo casi negro, doble borde
 * rojo→verde, texto pixel con sombra y un copo ❄. Solo CSS: aparece con hover y con foco de
 * teclado dentro del elemento. `children` debe ser un único elemento (recibe `aria-describedby`).
 * `className` reemplaza la clase de display del contenedor (por defecto `inline-flex`).
 */
export default function Tooltip({ content, children, className = 'inline-flex' }) {
  const id = useId()
  const trigger = isValidElement(children)
    ? cloneElement(children, { 'aria-describedby': id })
    : children

  return (
    <span className={`group/tip relative ${className}`}>
      {trigger}
      <span
        id={id}
        role="tooltip"
        className="pointer-events-none absolute bottom-full left-1/2 z-50 mb-2.5 hidden w-max max-w-52 -translate-x-1/2 animate-tip-in group-focus-within/tip:block group-hover/tip:block motion-reduce:animate-none"
      >
        <span
          className={`block bg-gradient-to-b from-xmas-red to-xmas-green-light p-0.5 ${NOTCHED}`}
        >
          <span
            className={`block bg-[#100010]/95 px-2.5 py-2 text-center font-pixel text-[10px] leading-relaxed text-snow [text-shadow:1px_1px_0_#000] ${NOTCHED}`}
          >
            <span aria-hidden="true" className="text-xmas-gold-light">
              ❄{' '}
            </span>
            {content}
          </span>
        </span>
        {/* Flechita pixel hacia el elemento */}
        <span
          aria-hidden="true"
          className="absolute top-full left-1/2 flex -translate-x-1/2 flex-col items-center"
        >
          <i className="block h-0.5 w-3 bg-xmas-green-light" />
          <i className="block h-0.5 w-2 bg-xmas-green-light" />
          <i className="block h-0.5 w-1 bg-xmas-green-light" />
        </span>
      </span>
    </span>
  )
}
