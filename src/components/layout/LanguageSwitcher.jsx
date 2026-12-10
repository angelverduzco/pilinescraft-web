import { useI18n } from '../../hooks/useI18n.js'
import { LOCALES } from '../../i18n/context.js'

/** Selector EN | ES. La elección se recuerda en el navegador (ver I18nProvider). */
export default function LanguageSwitcher({ className = '' }) {
  const { locale, setLocale, t } = useI18n()

  return (
    <div
      role="group"
      aria-label={t('lang.label')}
      className={`inline-flex overflow-hidden rounded-md border border-night-500 ${className}`}
    >
      {LOCALES.map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-pressed={code === locale}
          onClick={() => setLocale(code)}
          className={`px-2.5 py-2 font-pixel text-[10px] leading-none uppercase transition-colors cursor-pointer ${
            code === locale ? 'bg-xmas-gold text-night-950' : 'text-snow/80 hover:bg-white/10'
          }`}
        >
          {code}
        </button>
      ))}
    </div>
  )
}
