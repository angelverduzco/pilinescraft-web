import { useCallback, useEffect, useMemo, useState } from 'react'
import { createFormatters } from '../lib/format.js'
import { DEFAULT_LOCALE, I18nContext, LOCALES, STORAGE_KEY } from './context.js'
import en from './messages/en.js'
import es from './messages/es.js'

const MESSAGES = { en, es }
const INTL = { en: 'en-US', es: 'es-MX' }

const lookup = (messages, path) => path.split('.').reduce((node, key) => node?.[key], messages)
const interpolate = (text, vars) =>
  vars ? text.replace(/\{(\w+)\}/g, (match, name) => vars[name] ?? match) : text

function initialLocale() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (LOCALES.includes(saved)) return saved
  } catch {
    // localStorage no disponible: se usa el idioma por defecto
  }
  return DEFAULT_LOCALE
}

/**
 * Idioma de la interfaz (inglés por defecto, se recuerda en el navegador). Expone por contexto:
 * - `t(clave, vars)`: texto de la interfaz (`{nombre}` se sustituye con `vars`).
 * - `tp(clave, n, vars)`: igual, eligiendo `claveOne` o `claveMany` según `n`.
 * - `tr(valor)`: texto de los JSON, que puede ser `string` o `{ en, es }`.
 * - `fmt`: formateadores de números, tiempos y fechas del idioma activo.
 */
export default function I18nProvider({ children }) {
  const [locale, setLocaleState] = useState(initialLocale)

  const setLocale = useCallback((next) => {
    setLocaleState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // modo privado o cuota llena: la elección vale solo para esta visita
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  const value = useMemo(() => {
    const fmt = createFormatters(INTL[locale])
    const t = (key, vars) =>
      interpolate(lookup(MESSAGES[locale], key) ?? lookup(MESSAGES.en, key) ?? key, vars)
    const tp = (key, count, vars) =>
      t(`${key}${count === 1 ? 'One' : 'Many'}`, { count: fmt.number(count), ...vars })
    const tr = (value) =>
      value && typeof value === 'object' && !Array.isArray(value)
        ? (value[locale] ?? value.en ?? '')
        : value
    return { locale, setLocale, t, tp, tr, fmt }
  }, [locale, setLocale])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}
