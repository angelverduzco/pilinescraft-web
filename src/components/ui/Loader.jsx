import { useI18n } from '../../hooks/useI18n.js'

/** Indicador de carga con tres cuadros pixel que parpadean. */
export default function Loader({ label }) {
  const { t } = useI18n()
  return (
    <div role="status" className="flex flex-col items-center gap-3 py-12 text-snow/70">
      <div aria-hidden="true" className="flex gap-1.5">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="size-3 animate-twinkle bg-xmas-gold motion-reduce:animate-none"
            style={{ animationDelay: `${i * 0.25}s` }}
          />
        ))}
      </div>
      <p className="font-pixel text-[10px] leading-relaxed">{label ?? t('common.loading')}</p>
    </div>
  )
}
