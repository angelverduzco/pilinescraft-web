/**
 * Proveedores de skins en orden de prioridad. Si uno falla, PlayerAvatar prueba el siguiente
 * y por último usa la imagen local. `type`: 'head' (2D), 'bust' (busto 3D) o 'full' (cuerpo 3D).
 */
const PROVIDERS = [
  {
    id: 'crafty',
    url: (who, type) =>
      `https://render.crafty.gg/${type === 'head' ? '2d/head' : `3d/${type}`}/${who}`,
  },
  {
    id: 'mc-heads',
    url: (who, type) =>
      `https://mc-heads.net/${{ head: 'avatar', bust: 'head', full: 'player' }[type]}/${who}`,
  },
]

export const FALLBACK_SKIN = '/img/ui/steve.svg'

/** Lista de URLs a intentar, ya con el identificador (uuid o nombre) codificado. */
export function skinUrls(who, type = 'head') {
  const id = encodeURIComponent(who)
  return [...PROVIDERS.map((p) => p.url(id, type)), FALLBACK_SKIN]
}
