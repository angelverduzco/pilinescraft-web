import { isRouteErrorResponse, Link, useRouteError } from 'react-router'
import PageHeader from '../components/ui/PageHeader.jsx'
import { ROUTES } from '../config.js'
import { useI18n } from '../hooks/useI18n.js'

/** Se muestra dentro del layout cuando una ruta falla (p. ej. no se pudo cargar su chunk). */
export default function RouteError() {
  const { t } = useI18n()
  const error = useRouteError()
  const message = isRouteErrorResponse(error)
    ? `${error.status} · ${error.statusText}`
    : t('routeError.message')

  if (import.meta.env.DEV) console.error(error)

  return (
    <>
      <PageHeader emoji="🧨" title={t('routeError.title')} subtitle={message} />
      <div className="flex justify-center gap-3 pb-16">
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="rounded-md bg-xmas-red px-5 py-3 font-pixel text-xs leading-relaxed text-white shadow-block hover:bg-xmas-red-dark"
        >
          {t('common.retry')}
        </button>
        <Link
          to={ROUTES.home}
          className="rounded-md border border-night-500 px-5 py-3 font-pixel text-xs leading-relaxed text-snow hover:bg-white/5"
        >
          {t('routeError.home')}
        </Link>
      </div>
    </>
  )
}
