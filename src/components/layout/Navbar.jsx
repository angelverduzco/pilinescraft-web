import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { NAV_ITEMS, SITE_NAME } from '../../config.js'
import ChristmasLights from './ChristmasLights.jsx'

const linkClass = ({ isActive }) =>
  `rounded-md px-3 py-1.5 text-sm font-semibold transition-colors ${
    isActive
      ? 'bg-xmas-red text-white shadow-block'
      : 'text-snow/80 hover:bg-white/5 hover:text-white'
  }`

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const [prevPath, setPrevPath] = useState(pathname)

  // Cierra el menú móvil al navegar (ajuste de estado durante el render, sin efecto)
  if (pathname !== prevPath) {
    setPrevPath(pathname)
    setOpen(false)
  }

  // Cierra con Escape
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-40 bg-night-950/90 backdrop-blur">
      <nav
        aria-label="Principal"
        className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4"
      >
        <Link to="/" className="flex items-center gap-2" aria-label={`${SITE_NAME}, inicio`}>
          <img src="/favicon.svg" alt="" className="size-6 [image-rendering:pixelated]" />
          <span className="text-xmas-gradient font-pixel text-xl font-bold">{SITE_NAME}</span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.to}>
              <NavLink to={item.to} end={item.end} className={linkClass}>
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="rounded-md p-2 text-snow hover:bg-white/5 lg:hidden"
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {open && (
        <ul
          id="menu-movil"
          className="flex flex-col gap-1 border-t border-night-600/70 px-4 py-3 lg:hidden"
        >
          {NAV_ITEMS.map((item) => (
            <li key={item.to}>
              <NavLink to={item.to} end={item.end} className={(s) => `block ${linkClass(s)}`}>
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      )}

      <ChristmasLights />
    </header>
  )
}
