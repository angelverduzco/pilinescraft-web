// Traducciones de mobs y bloques en public/data/names.json: { es: { mobs, blocks }, en: { … } }.
// Editable sin recompilar. Lo que no esté traducido se muestra con el ID limpiado (sin namespace
// ni guiones bajos), que en inglés ya es el nombre de Minecraft. Por eso `en` solo necesita los
// IDs de mods. Para encontrar lo que falta: `npm run names:check` (scripts/check-names.mjs).

let dictionary = {}

/** Carga names.json una sola vez. Se llama al arrancar la app; si falla, se muestran IDs limpios. */
export async function loadNames() {
  try {
    const res = await fetch('/data/names.json', { cache: 'no-cache' })
    if (res.ok) dictionary = await res.json()
  } catch {
    // Sin traducciones: la app sigue funcionando con IDs limpios
  }
}

/** "snowyspirit:snow_globe" → "Snow globe" */
function prettify(id) {
  const name = id.split(':').pop().replaceAll('_', ' ')
  return name.charAt(0).toUpperCase() + name.slice(1)
}

export const mobName = (id, locale) => dictionary[locale]?.mobs?.[id] ?? prettify(id)
export const blockName = (id, locale) => dictionary[locale]?.blocks?.[id] ?? prettify(id)
