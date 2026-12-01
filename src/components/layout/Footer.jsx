import { SITE_NAME } from '../../config.js'
import { useI18n } from '../../hooks/useI18n.js'

const YEAR = new Date().getFullYear()

export default function Footer() {
  const { t } = useI18n()
  return (
    <footer className="relative z-10 border-t border-night-600/70 bg-night-950/60 px-4 py-6 text-center text-sm">
      <p className="text-snow/80">
        <span aria-hidden="true">🎁</span> {SITE_NAME} · {t('footer.made')} · {YEAR}
      </p>
      <p className="mt-1 text-xs text-snow/50">{t('footer.disclaimer')}</p>
    </footer>
  )
}
