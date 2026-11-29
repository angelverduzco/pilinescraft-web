import Card from '../components/ui/Card.jsx'
import ErrorState from '../components/ui/ErrorState.jsx'
import Loader from '../components/ui/Loader.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import { useJson } from '../hooks/useJson.js'

export default function Reglas() {
  const { data: site, error, loading } = useJson('/data/site.json')

  return (
    <>
      <PageHeader
        emoji="📜"
        title="Reglas del servidor"
        subtitle="Para que todos disfrutemos de una Navidad feliz."
      />

      <div className="mx-auto max-w-4xl px-4 pb-20">
        {loading && <Loader />}
        {error && <ErrorState>No pudimos cargar las reglas. Inténtalo de nuevo.</ErrorState>}

        {site && (
          <ol className="grid gap-4 md:grid-cols-2">
            {site.rules.map((rule, i) => (
              <li key={rule.title} className="flex">
                <Card className="flex w-full gap-4">
                  <span aria-hidden="true" className="font-pixel text-3xl text-xmas-red">
                    {i + 1}
                  </span>
                  <div>
                    <h2 className="font-pixel text-xl">{rule.title}</h2>
                    <p className="mt-1 text-snow/80">{rule.text}</p>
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
