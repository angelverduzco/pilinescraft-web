import { Download, ExternalLink } from 'lucide-react'
import { Link } from 'react-router'
import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'
import ErrorState from '../components/ui/ErrorState.jsx'
import Loader from '../components/ui/Loader.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import { SERVER } from '../config.js'
import { useJson } from '../hooks/useJson.js'

function StepAction({ action, site }) {
  if (action === 'prism') {
    return (
      <Button href={site.prismUrl} variant="outline" target="_blank" rel="noopener noreferrer" className="mt-3 text-base!">
        Ir a Prism Launcher <ExternalLink className="size-4" />
      </Button>
    )
  }

  if (action === 'download') {
    // Si modpackUrl está vacío, el botón aparece desactivado
    if (!site.modpackUrl) {
      return (
        <p className="mt-3 inline-flex items-center gap-2 rounded-md border border-night-500 px-4 py-2 font-pixel text-base text-snow/50">
          <Download className="size-4" /> Descarga disponible pronto
        </p>
      )
    }
    return (
      <Button href={site.modpackUrl} download className="mt-3 text-base!">
        <Download className="size-4" /> Descargar instancia
      </Button>
    )
  }

  return null
}

export default function ComoEntrar() {
  const { data: site, error, loading } = useJson('/data/site.json')

  return (
    <>
      <PageHeader
        emoji="🛷"
        title="Cómo entrar"
        subtitle="Sigue estos pasos y estarás jugando en pocos minutos."
      />

      <div className="mx-auto max-w-3xl px-4 pb-20">
        {loading && <Loader />}
        {error && <ErrorState>No pudimos cargar los pasos. Inténtalo de nuevo.</ErrorState>}

        {site && (
          <>
            <p className="mb-6 text-center text-sm text-snow/70">
              Versión de Minecraft:{' '}
              <strong className="text-xmas-gold">Java {SERVER.version}</strong>
            </p>

            <ol className="space-y-4">
              {site.steps.map((step, i) => (
                <li key={step.title}>
                  <Card className="flex gap-4">
                    <span
                      aria-hidden="true"
                      className="grid size-12 shrink-0 place-items-center rounded-md bg-xmas-red font-pixel text-2xl text-white shadow-block"
                    >
                      {i + 1}
                    </span>
                    <div className="min-w-0">
                      <h2 className="font-pixel text-xl">
                        <span aria-hidden="true">{step.emoji}</span> {step.title}
                      </h2>
                      <p className="mt-1 text-snow/80">{step.text}</p>
                      <StepAction action={step.action} site={site} />
                    </div>
                  </Card>
                </li>
              ))}
            </ol>

            <p className="mt-8 text-center text-sm text-snow/70">
              Antes de entrar, revisa las{' '}
              <Link to="/reglas" className="text-xmas-gold underline">
                reglas del servidor
              </Link>
              .
            </p>
          </>
        )}
      </div>
    </>
  )
}
