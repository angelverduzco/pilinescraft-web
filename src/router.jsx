import { createBrowserRouter, Navigate } from 'react-router'
import { ROUTES } from './config.js'
import RootLayout from './layouts/RootLayout.jsx'
import LegacyPlayerRedirect from './pages/LegacyPlayerRedirect.jsx'
import RouteError from './pages/RouteError.jsx'

/** Carga diferida de una página: cada ruta genera su propio chunk. */
const page = (load) => async () => ({ Component: (await load()).default })

/** Redirección de una ruta antigua (en español) a la nueva. */
const redirect = (path, to) => ({ path, element: <Navigate to={to} replace /> })

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [
      {
        // Ruta sin path: los errores se muestran dentro del layout (navbar y footer siguen visibles).
        ErrorBoundary: RouteError,
        children: [
          { index: true, lazy: page(() => import('./pages/Home.jsx')) },
          { path: 'how-to-join', lazy: page(() => import('./pages/ComoEntrar.jsx')) },
          { path: 'mods', lazy: page(() => import('./pages/Mods.jsx')) },
          { path: 'mods/:id', lazy: page(() => import('./pages/ModDetail.jsx')) },
          { path: 'players', lazy: page(() => import('./pages/Jugadores.jsx')) },
          { path: 'players/:name', lazy: page(() => import('./pages/JugadorDetail.jsx')) },
          { path: 'leaderboard', lazy: page(() => import('./pages/Tops.jsx')) },
          { path: 'status', lazy: page(() => import('./pages/Estado.jsx')) },
          { path: 'gallery', lazy: page(() => import('./pages/Galeria.jsx')) },
          { path: 'rules', lazy: page(() => import('./pages/Reglas.jsx')) },
          { path: 'tips', lazy: page(() => import('./pages/Tips.jsx')) },

          // Rutas antiguas en español: se mantienen para no romper enlaces ya compartidos
          redirect('como-entrar', ROUTES.join),
          redirect('jugadores', ROUTES.players),
          { path: 'jugadores/:name', element: <LegacyPlayerRedirect /> },
          redirect('tops', ROUTES.leaderboard),
          redirect('estado', ROUTES.status),
          redirect('galeria', ROUTES.gallery),
          redirect('reglas', ROUTES.rules),

          { path: '*', lazy: page(() => import('./pages/NotFound.jsx')) },
        ],
      },
    ],
  },
])
