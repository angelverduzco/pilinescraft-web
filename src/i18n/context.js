import { createContext } from 'react'

export const LOCALES = ['en', 'es']
export const DEFAULT_LOCALE = 'en'
export const STORAGE_KEY = 'pilinescraft:lang'

/** Valor por defecto: sirve para que los componentes no fallen si se usan fuera del proveedor. */
export const I18nContext = createContext(null)
