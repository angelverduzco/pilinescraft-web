import { Link } from 'react-router'

const VARIANTS = {
  red: 'bg-xmas-red text-white hover:bg-xmas-red-dark',
  green: 'bg-xmas-green text-white hover:bg-xmas-green-light',
  outline: 'border border-night-500 text-snow hover:bg-white/5',
}

/** Botón-enlace. `to` para rutas internas, `href` para externas. */
export default function Button({ to, href, variant = 'red', className = '', children, ...rest }) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 font-pixel text-xs leading-relaxed shadow-block transition-colors ${VARIANTS[variant]} ${className}`
  if (to) {
    return (
      <Link to={to} className={cls} {...rest}>
        {children}
      </Link>
    )
  }
  return (
    <a href={href} className={cls} target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
    </a>
  )
}
