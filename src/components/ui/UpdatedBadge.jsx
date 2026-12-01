import { useEffect, useState } from 'react'
import { STATUS } from '../../config.js'
import { useI18n } from '../../hooks/useI18n.js'
import Tooltip from './Tooltip.jsx'

/**
 * Cuándo se actualizó por última vez un dato (estadísticas o estado). Píldora llamativa con el
 * tiempo relativo y, en el tooltip, la fecha exacta. Pasa a ámbar si el dato está desactualizado.
 */
export default function UpdatedBadge({ updatedAt, stale = false, className = '' }) {
  const { t, fmt } = useI18n()
  // La hora vive en estado (no se llama a Date.now() durante el render)
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 30_000)
    return () => clearInterval(id)
  }, [])

  if (!updatedAt) return null

  const date = updatedAt instanceof Date ? updatedAt : new Date(updatedAt)
  const isStale = stale || now - date.getTime() > STATUS.staleAfterMs
  const when = fmt.relative(date, now)

  return (
    <div className={`flex justify-center ${className}`}>
      <Tooltip content={fmt.dateTime(date)}>
        <span
          tabIndex={0}
          className={`inline-flex items-center gap-2 rounded-full border-2 px-4 py-1.5 text-sm font-bold shadow-block ${
            isStale
              ? 'border-amber-500 bg-amber-500/15 text-amber-300'
              : 'border-xmas-gold bg-xmas-gold/15 text-xmas-gold-light'
          }`}
        >
          <span aria-hidden="true">{isStale ? '⚠️' : '🕒'}</span>
          {t(isStale ? 'updated.stale' : 'updated.label', { when })}
        </span>
      </Tooltip>
    </div>
  )
}
