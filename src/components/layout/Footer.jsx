import { SITE_NAME } from '../../config.js'

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-night-600/70 bg-night-950/60 px-4 py-6 text-center text-sm">
      <p className="text-snow/80">
        <span aria-hidden="true">🎁</span> {SITE_NAME} · Hecho con espíritu navideño · {YEAR}
      </p>
      <p className="mt-1 text-xs text-snow/50">
        No afiliado a Mojang Studios ni a Microsoft. Minecraft es una marca de Mojang Studios.
      </p>
    </footer>
  )
}
