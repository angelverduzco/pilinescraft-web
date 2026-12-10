import Card from '../components/ui/Card.jsx'
import ErrorState from '../components/ui/ErrorState.jsx'
import Loader from '../components/ui/Loader.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import { useI18n } from '../hooks/useI18n.js'
import { useJson } from '../hooks/useJson.js'

export default function Tips() {
  const { t, tr } = useI18n()
  const { data: tips, error, loading } = useJson('/data/tips.json')

  return (
    <>
      <PageHeader emoji="💡" title={t('tips.title')} subtitle={t('tips.subtitle')} />

      <div className="mx-auto max-w-4xl px-4 pb-20">
        {loading && <Loader />}
        {error && <ErrorState>{t('tips.error')}</ErrorState>}

        {tips && (
          <ul className="grid gap-4 md:grid-cols-2">
            {tips.map((tip, i) => (
              <li key={i} className="flex">
                <Card className="w-full">
                  <h2 className="font-pixel text-xs leading-relaxed">{tr(tip.title)}</h2>
                  <p className="mt-2 text-snow/80">{tr(tip.text)}</p>
                </Card>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  )
}
