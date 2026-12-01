import { Outlet, ScrollRestoration, useNavigation } from 'react-router'
import Footer from '../components/layout/Footer.jsx'
import Navbar from '../components/layout/Navbar.jsx'
import Snow from '../components/layout/Snow.jsx'
import { useI18n } from '../hooks/useI18n.js'

export default function RootLayout() {
  const { t } = useI18n()
  const navigation = useNavigation()
  const isLoading = navigation.state === 'loading'

  return (
    <div className="relative flex min-h-dvh flex-col">
      <a
        href="#content"
        className="sr-only z-50 rounded-md bg-xmas-gold px-4 py-2 font-bold text-night-950 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {t('common.skip')}
      </a>

      {/* Barra de progreso mientras se carga una página diferida */}
      <div
        aria-hidden="true"
        className={`fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-xmas-gold transition-transform duration-500 ${
          isLoading ? 'scale-x-75' : 'scale-x-0'
        }`}
      />

      <Snow />
      <Navbar />

      <main id="content" className="relative z-10 flex-1">
        <Outlet />
      </main>

      <Footer />
      <ScrollRestoration />
    </div>
  )
}
