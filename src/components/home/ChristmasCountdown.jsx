import { useEffect, useState } from 'react'

const pad = (n) => String(n).padStart(2, '0')

/** Siguiente hito: Navidad; el día 25 no hay cuenta; del 26 al 31 de diciembre, Año Nuevo. */
function nextTarget(now) {
  const date = new Date(now)
  const year = date.getFullYear()
  const christmas = new Date(year, 11, 25).getTime()
  if (now < christmas) return { time: christmas, label: 'Cuenta atrás para Navidad' }
  if (date.getMonth() === 11 && date.getDate() === 25) return null
  return { time: new Date(year + 1, 0, 1).getTime(), label: 'Cuenta atrás para Año Nuevo' }
}

export default function ChristmasCountdown() {
  // La hora vive en estado (no se llama a Date.now() durante el render)
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])

  const target = nextTarget(now)
  if (!target) {
    return (
      <p className="font-pixel text-2xl text-xmas-gold">
        ¡Feliz Navidad! <span aria-hidden="true">🎅</span>
      </p>
    )
  }

  const diff = Math.max(0, target.time - now)
  const days = Math.floor(diff / 86_400_000)
  const hours = Math.floor(diff / 3_600_000) % 24
  const minutes = Math.floor(diff / 60_000) % 60
  const seconds = Math.floor(diff / 1000) % 60

  const units = [
    [days, 'días'],
    [pad(hours), 'horas'],
    [pad(minutes), 'min'],
    [pad(seconds), 'seg'],
  ]

  return (
    // El aria-label solo cambia cada hora, así que los lectores de pantalla no se saturan
    <div
      role="timer"
      aria-live="off"
      aria-label={`${target.label}: ${days} días y ${hours} horas`}
      className="inline-flex flex-col items-center gap-2"
    >
      <p aria-hidden="true" className="text-sm font-semibold text-snow/90">
        🎄 {target.label}
      </p>
      <div aria-hidden="true" className="flex gap-2">
        {units.map(([value, label]) => (
          <div
            key={label}
            className="min-w-14 rounded-md border border-xmas-gold/40 bg-night-950/70 px-2 py-1.5 shadow-block"
          >
            <p className="font-pixel text-2xl text-xmas-gold tabular-nums">{value}</p>
            <p className="text-[10px] tracking-wide text-snow/70 uppercase">{label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
