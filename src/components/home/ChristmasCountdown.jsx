import { useEffect, useState } from 'react'
import { useI18n } from '../../hooks/useI18n.js'

const pad = (n) => String(n).padStart(2, '0')

/** Siguiente hito: Navidad; el día 25 no hay cuenta; del 26 al 31 de diciembre, Año Nuevo. */
function nextTarget(now) {
  const date = new Date(now)
  const year = date.getFullYear()
  const christmas = new Date(year, 11, 25).getTime()
  if (now < christmas) return { time: christmas, labelKey: 'countdown.christmas' }
  if (date.getMonth() === 11 && date.getDate() === 25) return null
  return { time: new Date(year + 1, 0, 1).getTime(), labelKey: 'countdown.newYear' }
}

export default function ChristmasCountdown() {
  const { t } = useI18n()
  // La hora vive en estado (no se llama a Date.now() durante el render)
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])

  const target = nextTarget(now)
  if (!target) {
    return (
      <p className="font-pixel text-base leading-relaxed text-xmas-gold">
        {t('countdown.merry')} <span aria-hidden="true">🎅</span>
      </p>
    )
  }

  const diff = Math.max(0, target.time - now)
  const days = Math.floor(diff / 86_400_000)
  const hours = Math.floor(diff / 3_600_000) % 24
  const minutes = Math.floor(diff / 60_000) % 60
  const seconds = Math.floor(diff / 1000) % 60
  const label = t(target.labelKey)

  const units = [
    [days, t('countdown.days')],
    [pad(hours), t('countdown.hours')],
    [pad(minutes), t('countdown.min')],
    [pad(seconds), t('countdown.sec')],
  ]

  return (
    // El aria-label solo cambia cada hora, así que los lectores de pantalla no se saturan
    <div
      role="timer"
      aria-live="off"
      aria-label={t('countdown.aria', { label, days, hours })}
      className="inline-flex flex-col items-center gap-2"
    >
      <p aria-hidden="true" className="text-sm font-semibold text-snow/90">
        🎄 {label}
      </p>
      <div aria-hidden="true" className="flex gap-2">
        {units.map(([value, unit]) => (
          <div
            key={unit}
            className="min-w-14 rounded-md border border-xmas-gold/40 bg-night-950/70 px-2 py-2 shadow-block"
          >
            <p className="font-pixel text-base leading-none text-xmas-gold tabular-nums">{value}</p>
            <p className="mt-1.5 text-[10px] tracking-wide text-snow/70 uppercase">{unit}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
