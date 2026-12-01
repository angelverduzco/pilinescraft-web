import { useState } from 'react'
import { useI18n } from '../hooks/useI18n.js'
import { skinUrls } from '../lib/skins.js'

function SkinImage({ who, name, type, size, className }) {
  const { t } = useI18n()
  const urls = skinUrls(who, type)
  const [index, setIndex] = useState(0)
  const isLast = index >= urls.length - 1

  return (
    <img
      src={urls[index]}
      alt={t('skin.alt', { name })}
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      onError={() => !isLast && setIndex(index + 1)}
      className={`${type === 'head' || isLast ? '[image-rendering:pixelated]' : ''} ${className}`}
    />
  )
}

/** Skin de un jugador con cadena de respaldo. Usa `uuid` si se conoce; si no, el nombre. */
export default function PlayerAvatar({ name, uuid, type = 'head', size = 40, className = '' }) {
  const who = uuid || name
  // La key reinicia el estado de error cuando cambia el jugador o el tipo
  return (
    <SkinImage
      key={`${who}:${type}`}
      who={who}
      name={name}
      type={type}
      size={size}
      className={className}
    />
  )
}
