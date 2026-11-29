import { Outlet, ScrollRestoration, useNavigation } from 'react-router'
import Footer from '../components/layout/Footer.jsx'
import Navbar from '../components/layout/Navbar.jsx'
import Snow from '../components/layout/Snow.jsx'

export default function RootLayout() {
  const navigation = useNavigation()
  const isLoading = navigation.state === 'loading'

  return (
    <>
      <div className="relative flex min-h-dvh flex-col">
        <a
          href="#contenido"
          className="sr-only z-50 rounded-md bg-xmas-gold px-4 py-2 font-bold text-night-950 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Saltar al contenido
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

        <main id="contenido" className="relative z-10 flex-1">
          <Outlet />
        </main>

        <Footer />
        <ScrollRestoration />
      </div>
    </>
  )
}
