import { ChevronDown } from 'lucide-react'
import ChristmasCountdown from '../components/home/ChristmasCountdown.jsx'
import FestiveDivider from '../components/home/FestiveDivider.jsx'
import GalleryCarousel from '../components/home/GalleryCarousel.jsx'
import ModsPreview from '../components/home/ModsPreview.jsx'
import OnlineNow from '../components/home/OnlineNow.jsx'
import Reveal from '../components/home/Reveal.jsx'
import StatsStrip from '../components/home/StatsStrip.jsx'
import TopPodium from '../components/home/TopPodium.jsx'
import Button from '../components/ui/Button.jsx'
import StatusPill from '../components/ui/StatusPill.jsx'
import { SERVER, SITE_NAME } from '../config.js'
import { useServerStatus } from '../hooks/useServerStatus.js'
import { useStats } from '../hooks/useStats.js'

export default function Home() {
  const { status, loading } = useServerStatus()
  const stats = useStats()
  // Los bloques con estadísticas se ocultan si stats.json falla; mientras carga, reservan espacio
  const statsReady = !stats.loading && !stats.error

  return (
    <>
      <title>{`${SITE_NAME} · Servidor navideño de Minecraft`}</title>

      {/* Hero. La imagen de fondo es public/img/hero/hero.jpeg: reemplázala por la que prefieras */}
      <section
        className="relative flex min-h-[calc(100dvh-4.5rem)] flex-col items-center justify-center bg-cover bg-center px-4 py-16 text-center"
        style={{ backgroundImage: 'url(/img/hero/hero.jpeg)' }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-night-950/70 via-night-950/50 to-night-900"
        />
        <div className="relative flex flex-col items-center">
          <StatusPill status={status} loading={loading} className="mb-6" />
          <h1 className="text-xmas-gradient font-pixel text-5xl font-bold drop-shadow-lg sm:text-7xl md:text-8xl">
            {SITE_NAME}
          </h1>
          <p className="mt-4 text-lg md:text-2xl">
            <span aria-hidden="true">🎄</span> El servidor de Minecraft más navideño{' '}
            <span aria-hidden="true">🎁</span>
          </p>
          <div className="mt-6">
            <ChristmasCountdown />
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button to="/como-entrar" variant="red">
              Cómo entrar
            </Button>
            <Button to="/mods" variant="green">
              ✨ Ver información
            </Button>
          </div>
          <p className="mt-3 text-sm text-snow/70">Minecraft {SERVER.version}</p>
          <OnlineNow status={status} loading={loading} />
        </div>
        <a
          href="#bienvenida"
          aria-label="Bajar a la bienvenida"
          className="absolute bottom-6 rounded-full border-2 border-xmas-gold p-2 text-xmas-gold hover:bg-xmas-gold/10"
        >
          <ChevronDown className="size-6" />
        </a>
      </section>

      <FestiveDivider />

      {stats.loading ? (
        <div aria-hidden="true" className="h-40" />
      ) : (
        statsReady && (
          <Reveal>
            <StatsStrip status={status} players={stats.players} />
          </Reveal>
        )
      )}

      <Reveal>
        <section id="bienvenida" className="mx-auto max-w-3xl scroll-mt-20 px-4 py-16 text-center">
          <h2 className="font-pixel text-3xl text-xmas-gold md:text-4xl">
            ¡Bienvenido a {SITE_NAME}!
          </h2>
          <p className="mt-4 text-lg text-snow/85">
            Un servidor donde la Navidad dura todo el año: aldeas nevadas, mods festivos, eventos
            navideños y una comunidad que se encarga de que nunca falte el ponche. Instala el
            modpack, entra con tus amigos y construye tu propio rincón del Polo Norte.
          </p>
        </section>
      </Reveal>

      <FestiveDivider />

      {stats.loading ? (
        <div aria-hidden="true" className="h-96" />
      ) : (
        statsReady && (
          <Reveal>
            <TopPodium players={stats.players} />
          </Reveal>
        )
      )}

      <FestiveDivider />

      <Reveal>
        <ModsPreview />
      </Reveal>

      <Reveal>
        <GalleryCarousel />
      </Reveal>

      <Reveal>
        <section className="mx-auto max-w-3xl px-4 pb-20">
          <div className="rounded-lg border border-xmas-red/40 bg-night-700/80 p-8 text-center shadow-block">
            <h2 className="text-xmas-gradient font-pixel text-3xl md:text-4xl">
              ¿Listo para jugar?
            </h2>
            <p className="mt-3 text-snow/80">Instala el modpack y únete a la fiesta.</p>
            <div className="mt-6 flex flex-col items-center gap-4">
              <Button to="/como-entrar" variant="red">
                Ver los pasos
              </Button>
            </div>
          </div>
        </section>
      </Reveal>
    </>
  )
}
