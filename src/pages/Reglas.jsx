import Card from '../components/ui/Card.jsx'
import ErrorState from '../components/ui/ErrorState.jsx'
import Loader from '../components/ui/Loader.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import { useI18n } from '../hooks/useI18n.js'
import { useJson } from '../hooks/useJson.js'

export default function Reglas() {
  const { t, tr } = useI18n()
  const { data: site, error, loading } = useJson('/data/site.json')

  return (
    <>
      <PageHeader emoji="📜" title={t('rules.title')} subtitle={t('rules.subtitle')} />

      <div className="mx-auto max-w-4xl px-4 pb-20">
        {loading && <Loader />}
        {error && <ErrorState>{t('rules.error')}</ErrorState>}

        {site && (
          <ol className="grid gap-4 md:grid-cols-2">
            {site.rules.map((rule, i) => (
              <li key={i} className="flex">
                <Card className="flex w-full gap-4">
                  <span
                    aria-hidden="true"
                    className="font-pixel text-xl leading-none text-xmas-red"
                  >
                    {i + 1}
                  </span>
                  <div>
                    <h2 className="font-pixel text-xs leading-relaxed">{tr(rule.title)}</h2>
                    <p className="mt-2 text-snow/80">{tr(rule.text)}</p>
                  </div>
                </Card>
              </li>
            ))}
          </ol>
        )}
      </div>
    </>
  )
}
