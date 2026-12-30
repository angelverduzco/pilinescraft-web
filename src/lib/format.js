/**
 * Formateadores según el idioma (`intl`: 'en-US' | 'es-MX'). Se crean una vez por idioma
 * en I18nProvider y se usan desde los componentes con `const { fmt } = useI18n()`.
 */
export function createFormatters(intl) {
  const numberFormat = new Intl.NumberFormat(intl)
  const dateTimeFormat = new Intl.DateTimeFormat(intl, { dateStyle: 'medium', timeStyle: 'short' })
  const longDateFormat = new Intl.DateTimeFormat(intl, { dateStyle: 'long' })

  /** 21368 → "21,368" */
  const number = (n) => numberFormat.format(Math.round(n))

  /** Ticks de Minecraft (20 por segundo) → "54 min", "3.5 h" o "136 h". */
  const playtime = (ticks) => {
    const minutes = ticks / 20 / 60
    if (minutes < 60) return `${Math.floor(minutes)} min`
    const hours = minutes / 60
    return hours < 10 ? `${hours.toFixed(1)} h` : `${number(hours)} h`
  }

  /** 12.34 → "12.3 km" · 344.2 → "344 km" */
  const km = (value) => `${value < 10 ? value.toFixed(1) : number(value)} km`

  return {
    number,
    playtime,
    km,
    dateTime: (date) => dateTimeFormat.format(date),
    longDate: (date) => longDateFormat.format(date),
  }
}

/** Minúsculas y sin acentos, para que «arana» encuentre «Araña». */
export const normalizeText = (s) =>
  s
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
