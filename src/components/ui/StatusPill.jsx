import { useI18n } from '../../hooks/useI18n.js'

/** Pastilla de estado: verde (en línea), roja (fuera de línea) o gris (comprobando / desconocido). */
export default function StatusPill({ status, loading, className = '' }) {
  const { t } = useI18n()
  let label = t('pill.checking')
  let dot = 'bg-snow/40'

  if (!loading) {
    if (status?.online === true) {
      label = t('pill.online')
      dot = 'bg-xmas-green-light shadow-[0_0_8px_2px_rgb(67_160_71/0.7)]'
    } else if (status?.online === false) {
      label = t('pill.offline')
      dot = 'bg-xmas-red shadow-[0_0_8px_2px_rgb(229_57_53/0.6)]'
    } else {
      label = t('pill.unknown')
    }
  }

  return (
    <span
      role="status"
      className={`inline-flex items-center gap-2.5 rounded-full border border-night-500 bg-night-800/90 px-4 py-2 font-pixel text-[10px] leading-none ${className}`}
    >
      <span aria-hidden="true" className={`size-2.5 rounded-full ${dot}`} />
      {label}
    </span>
  )
}
