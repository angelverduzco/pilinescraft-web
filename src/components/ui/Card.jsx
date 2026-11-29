import { Link } from 'react-router'

/** Tarjeta azul oscuro con sombra de bloque. Con `to` es un enlace con hover. */
export default function Card({ to, className = '', children }) {
  const base = `block rounded-lg border border-night-600 bg-night-700 p-5 shadow-block ${className}`
  if (!to) return <div className={base}>{children}</div>
  return (
    <Link
      to={to}
      className={`${base} transition hover:-translate-y-0.5 hover:border-xmas-gold/70 hover:bg-night-600`}
    >
      {children}
    </Link>
  )
}
