import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router'
import '@fontsource/press-start-2p/400.css'
import '@fontsource/nunito/400.css'
import '@fontsource/nunito/600.css'
import '@fontsource/nunito/700.css'
import './index.css'
import I18nProvider from './i18n/I18nProvider.jsx'
import { loadNames } from './lib/minecraftNames.js'
import { router } from './router.jsx'

// Las traducciones de mobs y bloques se cargan antes de pintar, para que las etiquetas
// nunca aparezcan sin traducir y luego cambien. loadNames() nunca lanza error.
loadNames().then(() => {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <I18nProvider>
        <RouterProvider router={router} />
      </I18nProvider>
    </StrictMode>,
  )
})
