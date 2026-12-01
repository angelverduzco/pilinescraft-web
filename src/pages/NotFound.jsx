import { Link } from 'react-router'
import PageHeader from '../components/ui/PageHeader.jsx'
import { ROUTES } from '../config.js'
import { useI18n } from '../hooks/useI18n.js'

export default function NotFound() {
  const { t } = useI18n()
  return (
    <>
      <PageHeader emoji="☃️" title="404" subtitle={t('notFound.subtitle')} />
      <div className="pb-16 text-center">
        <Link
          to={ROUTES.home}
          className="inline-block rounded-md bg-xmas-green px-5 py-3 font-pixel text-xs leading-relaxed text-white shadow-block hover:bg-xmas-green-light"
        >
          {t('notFound.back')}
        </Link>
      </div>
    </>
  )
}
