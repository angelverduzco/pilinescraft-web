import { ChevronDown } from 'lucide-react'
import ChristmasCountdown from '../components/home/ChristmasCountdown.jsx'
import FestiveDivider from '../components/home/FestiveDivider.jsx'
import GalleryCarousel from '../components/home/GalleryCarousel.jsx'
import ModsPreview from '../components/home/ModsPreview.jsx'
import OnlineNow from '../components/home/OnlineNow.jsx'
import Reveal from '../components/home/Reveal.jsx'
import StatsStrip from '../components/home/StatsStrip.jsx'
import TopPodium from '../components/home/TopPodium.jsx'
import ChristmasLights from '../components/layout/ChristmasLights.jsx'
import Button from '../components/ui/Button.jsx'
import StatusPill from '../components/ui/StatusPill.jsx'
import UpdatedBadge from '../components/ui/UpdatedBadge.jsx'
import { ROUTES, SERVER, SITE_NAME } from '../config.js'
import { useI18n } from '../hooks/useI18n.js'
import { useServerStatus } from '../hooks/useServerStatus.js'
import { useStats } from '../hooks/useStats.js'

export default function Home() {
  const { t } = useI18n()
  const { status, loading } = useServerStatus()
  const stats = useStats()
  // Los bloques con estadísticas se ocultan si stats.json falla; mientras carga, reservan espacio
  const statsReady = !stats.loading && !stats.error

  return (
    <>
      <title>{t('home.title', { name: SITE_NAME })}</title>

      {/* Hero. La imagen de fondo es public/img/hero/hero.jpeg: reemplázala por la que prefieras */}
      <section
        className="relative flex min-h-[calc(100dvh-3.5rem)] flex-col items-center justify-center bg-cover bg-center px-4 pt-20 pb-16 text-center"
        style={{ backgroundImage: 'url(/img/hero/hero.jpeg)' }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-night-950/70 via-night-950/50 to-night-900"
        />
        {/* Luces navideñas: solo aquí, en la parte de arriba del hero */}
        <ChristmasLights bordered={false} className="absolute inset-x-0 top-3 z-10" />

        <div className="relative flex flex-col items-center">
          <StatusPill status={status} loading={loading} className="mb-6" />
          <h1 className="text-xmas-gradient font-pixel text-2xl leading-snug drop-shadow-lg sm:text-4xl md:text-5xl lg:text-6xl">
            {SITE_NAME}
          </h1>
          <p className="mt-5 text-lg md:text-2xl">
            <span aria-hidden="true">🎄</span> {t('home.tagline')}{' '}
            <span aria-hidden="true">🎁</span>
          </p>
          <div className="mt-6">
            <ChristmasCountdown />
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button to={ROUTES.join} variant="red">
              {t('home.joinCta')}
            </Button>
            <Button to={ROUTES.mods} variant="green">
              {t('home.infoCta')}
            </Button>
          </div>
          <p className="mt-4 text-sm text-snow/70">
            {t('home.version', { version: SERVER.version })}
          </p>
          <OnlineNow status={status} loading={loading} />
        </div>
        <a
          href="#welcome"
          aria-label={t('home.scrollDown')}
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
            <UpdatedBadge updatedAt={stats.updatedAt} className="mt-10 px-4" />
            <StatsStrip status={status} players={stats.players} />
          </Reveal>
        )
      )}

      <Reveal>
        <section id="welcome" className="mx-auto max-w-3xl scroll-mt-20 px-4 py-16 text-center">
          <h2 className="font-pixel text-lg leading-relaxed text-xmas-gold md:text-2xl">
            {t('home.welcomeTitle', { name: SITE_NAME })}
          </h2>
          <p className="mt-5 text-lg text-snow/85">{t('home.welcomeText')}</p>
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
            <h2 className="text-xmas-gradient font-pixel text-lg leading-relaxed md:text-2xl">
              {t('home.finalTitle')}
            </h2>
            <p className="mt-4 text-snow/80">{t('home.finalText')}</p>
            <div className="mt-6 flex flex-col items-center gap-4">
              <Button to={ROUTES.join} variant="red">
                {t('home.finalButton')}
              </Button>
            </div>
          </div>
        </section>
      </Reveal>
    </>
  )
}
