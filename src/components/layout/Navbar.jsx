import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { NAV_ITEMS, ROUTES, SITE_NAME } from '../../config.js'
import { useI18n } from '../../hooks/useI18n.js'
import LanguageSwitcher from './LanguageSwitcher.jsx'

const linkClass = ({ isActive }) =>
  `rounded-md px-3 py-1.5 text-sm font-semibold transition-colors ${
    isActive
      ? 'bg-xmas-red text-white shadow-block'
      : 'text-snow/80 hover:bg-white/5 hover:text-white'
  }`

export default function Navbar() {
  const { t } = useI18n()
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
    <header className="sticky top-0 z-40 border-b border-night-600/70 bg-night-950/90 backdrop-blur">
      {/* Sin ancho máximo: el nombre queda pegado a la izquierda y los enlaces a la derecha */}
      <nav
        aria-label={t('nav.label')}
        className="flex h-14 items-center justify-between gap-3 px-4 md:px-6"
      >
        <Link
          to={ROUTES.home}
          className="flex shrink-0 items-center gap-2"
          aria-label={t('nav.homeAria', { name: SITE_NAME })}
        >
          <img src="/favicon.svg" alt="" className="size-6 [image-rendering:pixelated]" />
          <span className="text-xmas-gradient font-pixel text-sm leading-none md:text-base">
            {SITE_NAME}
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} end={item.end} className={linkClass}>
                  {t(item.key)}
                </NavLink>
              </li>
            ))}
          </ul>

          <LanguageSwitcher className="lg:ml-2" />

          <button
            type="button"
            className="rounded-md p-2 text-snow hover:bg-white/5 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t('nav.closeMenu') : t('nav.openMenu')}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </nav>

      {open && (
        <ul
          id="mobile-menu"
          className="flex flex-col gap-1 border-t border-night-600/70 px-4 py-3 lg:hidden"
        >
          {NAV_ITEMS.map((item) => (
            <li key={item.to}>
              <NavLink to={item.to} end={item.end} className={(s) => `block ${linkClass(s)}`}>
                {t(item.key)}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
