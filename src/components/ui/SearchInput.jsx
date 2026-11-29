import { Search } from 'lucide-react'

/** Campo de búsqueda con icono. Es un input controlado. */
export default function SearchInput({ value, onChange, placeholder, label, className = '' }) {
  return (
    <label className={`relative block ${className}`}>
      <span className="sr-only">{label ?? placeholder}</span>
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-snow/50"
      />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-md border border-night-500 bg-night-800 py-2 pr-3 pl-9 text-sm text-snow placeholder:text-snow/50 focus:border-xmas-gold focus:outline-none"
      />
    </label>
  )
}
