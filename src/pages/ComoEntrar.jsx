import { Download, ExternalLink } from 'lucide-react'
import { Link } from 'react-router'
import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'
import ErrorState from '../components/ui/ErrorState.jsx'
import Loader from '../components/ui/Loader.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import { ROUTES, SERVER } from '../config.js'
import { useI18n } from '../hooks/useI18n.js'
import { useJson } from '../hooks/useJson.js'

function StepAction({ action, site }) {
  const { t } = useI18n()

  if (action === 'prism') {
    return (
      <Button href={site.prismUrl} variant="outline" className="mt-4">
        {t('join.goPrism')} <ExternalLink className="size-4" />
      </Button>
    )
  }

  if (action === 'download') {
    // Si modpackUrl está vacío, el botón aparece desactivado
    if (!site.modpackUrl) {
      return (
        <p className="mt-4 inline-flex items-center gap-2 rounded-md border border-night-500 px-5 py-3 font-pixel text-xs leading-relaxed text-snow/50">
          <Download className="size-4" /> {t('join.downloadSoon')}
        </p>
      )
    }
    return (
      <Button href={site.modpackUrl} download className="mt-4">
        <Download className="size-4" /> {t('join.download')}
      </Button>
    )
  }

  return null
}

export default function ComoEntrar() {
  const { t, tr } = useI18n()
  const { data: site, error, loading } = useJson('/data/site.json')

  return (
    <>
      <PageHeader emoji="📝" title={t('join.title')} subtitle={t('join.subtitle')} />

      <div className="mx-auto max-w-3xl px-4 pb-20">
        {loading && <Loader />}
        {error && <ErrorState>{t('join.error')}</ErrorState>}

        {site && (
          <>
            <p className="mb-6 text-center text-sm text-snow/70">
              {t('join.version')} <strong className="text-xmas-gold">Java {SERVER.version}</strong>
            </p>

            <ol className="space-y-4">
              {site.steps.map((step, i) => (
                <li key={i}>
                  <Card className="flex gap-4">
                    <span
                      aria-hidden="true"
                      className="grid size-12 shrink-0 place-items-center rounded-md bg-xmas-red font-pixel text-lg text-white shadow-block"
                    >
                      {i + 1}
                    </span>
                    <div className="min-w-0">
                      <h2 className="font-pixel text-sm leading-relaxed">
                        <span aria-hidden="true">{step.emoji}</span> {tr(step.title)}
                      </h2>
                      <p className="mt-2 text-snow/80">{tr(step.text)}</p>
                      <StepAction action={step.action} site={site} />
                    </div>
                  </Card>
                </li>
              ))}
            </ol>

            <p className="mt-8 text-center text-sm text-snow/70">
              {t('join.beforePre')}
              <Link to={ROUTES.rules} className="text-xmas-gold underline">
                {t('join.beforeLink')}
              </Link>
              {t('join.beforePost')}
            </p>
          </>
        )}
      </div>
    </>
  )
}
