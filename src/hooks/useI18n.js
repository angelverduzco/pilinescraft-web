import { useContext } from 'react'
import { I18nContext } from '../i18n/context.js'

/** Idioma activo y utilidades de traducción (ver I18nProvider). */
export function useI18n() {
  const value = useContext(I18nContext)
  if (!value) throw new Error('useI18n debe usarse dentro de <I18nProvider>')
  return value
}
