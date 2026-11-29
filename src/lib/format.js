const numberFormat = new Intl.NumberFormat('es-MX')

/** 21368 → "21,368" */
export const formatNumber = (n) => numberFormat.format(Math.round(n))

/** Ticks de Minecraft (20 por segundo) → "54 min", "3.5 h" o "136 h". */
export function formatPlaytime(ticks) {
  const minutes = ticks / 20 / 60
  if (minutes < 60) return `${Math.floor(minutes)} min`
  const hours = minutes / 60
  return hours < 10 ? `${hours.toFixed(1)} h` : `${formatNumber(hours)} h`
}

/** 12.34 → "12.3 km" · 344.2 → "344 km" */
export const formatKm = (km) => `${km < 10 ? km.toFixed(1) : formatNumber(km)} km`

/** Minúsculas y sin acentos, para que «arana» encuentre «Araña». */
export const normalizeText = (s) =>
  s
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
