import { isRouteErrorResponse, Link, useRouteError } from 'react-router'
import PageHeader from '../components/ui/PageHeader.jsx'

/** Se muestra dentro del layout cuando una ruta falla (p. ej. no se pudo cargar su chunk). */
export default function RouteError() {
  const error = useRouteError()
  const message = isRouteErrorResponse(error)
    ? `${error.status} · ${error.statusText}`
    : 'Algo salió mal al cargar esta página.'

  if (import.meta.env.DEV) console.error(error)

  return (
    <>
      <PageHeader emoji="🧨" title="¡Ups!" subtitle={message} />
      <div className="flex justify-center gap-3 pb-16">
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="rounded-md bg-xmas-red px-5 py-2.5 font-pixel text-white shadow-block hover:bg-xmas-red-dark"
        >
          Reintentar
        </button>
        <Link
          to="/"
          className="rounded-md border border-night-500 px-5 py-2.5 font-pixel text-snow hover:bg-white/5"
        >
          Inicio
        </Link>
      </div>
    </>
  )
}
