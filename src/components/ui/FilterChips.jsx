/** Grupo de botones de filtro (selección única). `options`: [{ id, label }]. */
export default function FilterChips({ options, value, onChange, label = 'Filtrar' }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((opt) => {
        const active = opt.id === value
        return (
          <button
            key={opt.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(opt.id)}
            className={`rounded-md border px-3 py-1.5 text-sm font-bold transition-colors ${
              active
                ? 'border-xmas-gold bg-xmas-gold text-night-950'
                : 'border-night-500 bg-night-800 text-snow hover:bg-night-600'
            }`}
          >
            {opt.label}
          </button>
        )
      })}
    </div>
  )
}
