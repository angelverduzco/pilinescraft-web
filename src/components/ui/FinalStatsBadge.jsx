import { useI18n } from '../../hooks/useI18n.js'

/** Píldora que indica que las estadísticas son las finales de la temporada (ya no cambian). */
export default function FinalStatsBadge({ className = '' }) {
  const { t } = useI18n()

  return (
    <div className={`flex justify-center ${className}`}>
      <span className="inline-flex items-center gap-2 rounded-full border-2 border-xmas-gold bg-xmas-gold/15 px-4 py-1.5 text-sm font-bold text-xmas-gold-light shadow-block">
        <span aria-hidden="true">🏁</span>
        {t('finalStats')}
      </span>
    </div>
  )
}
