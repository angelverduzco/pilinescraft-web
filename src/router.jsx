import { createBrowserRouter } from 'react-router'
import RootLayout from './layouts/RootLayout.jsx'
import RouteError from './pages/RouteError.jsx'

/** Carga diferida de una página: cada ruta genera su propio chunk. */
const page = (load) => async () => ({ Component: (await load()).default })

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
          { path: 'como-entrar', lazy: page(() => import('./pages/ComoEntrar.jsx')) },
          { path: 'mods', lazy: page(() => import('./pages/Mods.jsx')) },
          { path: 'mods/:id', lazy: page(() => import('./pages/ModDetail.jsx')) },
          { path: 'jugadores', lazy: page(() => import('./pages/Jugadores.jsx')) },
          { path: 'jugadores/:name', lazy: page(() => import('./pages/JugadorDetail.jsx')) },
          { path: 'tops', lazy: page(() => import('./pages/Tops.jsx')) },
          { path: 'estado', lazy: page(() => import('./pages/Estado.jsx')) },
          { path: 'galeria', lazy: page(() => import('./pages/Galeria.jsx')) },
          { path: 'reglas', lazy: page(() => import('./pages/Reglas.jsx')) },
          { path: '*', lazy: page(() => import('./pages/NotFound.jsx')) },
        ],
      },
    ],
  },
])
