/** Mensaje de error amistoso para cuando falla la carga de datos. */
export default function ErrorState({ title = 'No se pudo cargar', children }) {
  return (
    <div
      role="alert"
      className="mx-auto max-w-md rounded-lg border border-xmas-red/50 bg-night-700 p-6 text-center shadow-block"
    >
      <p aria-hidden="true" className="text-3xl">
        🧨
      </p>
      <p className="mt-2 font-pixel text-lg text-xmas-red">{title}</p>
      {children && <p className="mt-2 text-sm text-snow/70">{children}</p>}
      <button
        type="button"
        onClick={() => window.location.reload()}
        className="mt-4 rounded-md border border-night-500 px-4 py-2 font-pixel text-sm hover:bg-white/5"
      >
        Reintentar
      </button>
    </div>
  )
}
