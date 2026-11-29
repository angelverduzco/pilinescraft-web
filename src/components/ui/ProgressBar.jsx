/** Barra de progreso decorativa; el valor ya se muestra como texto junto a ella. */
export default function ProgressBar({ value, max, className = '' }) {
  const percent = max > 0 ? Math.max(2, Math.round((value / max) * 100)) : 0
  return (
    <div
      aria-hidden="true"
      className={`h-1.5 overflow-hidden rounded-full bg-night-800 ${className}`}
    >
      <div className="h-full rounded-full bg-xmas-green-light" style={{ width: `${percent}%` }} />
    </div>
  )
}
