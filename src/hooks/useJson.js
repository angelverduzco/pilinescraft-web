import { useEffect, useState } from 'react'

// Caché en memoria durante la sesión: evita volver a pedir el mismo JSON al navegar.
// Cada entrada guarda cuándo se pidió para poder caducarla (`maxAge`).
const cache = new Map()

function loadJson(url, maxAge) {
  const entry = cache.get(url)
  if (entry && Date.now() - entry.at < maxAge) return entry.request

  // `no-cache`: el navegador revalida con el servidor (ETag) en vez de usar una copia vieja.
  const request = fetch(url, { cache: 'no-cache' })
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status} al cargar ${url}`)
      return res.json()
    })
    .catch((error) => {
      cache.delete(url) // permite reintentar
      throw error
    })
  cache.set(url, { request, at: Date.now() })
  return request
}

/**
 * Carga un JSON local (`/data/...`). Devuelve `{ data, error, loading }`.
 * - Con `url` nula no pide nada (útil para cargas condicionales).
 * - `maxAge` (ms): tiempo que se reutiliza la copia en memoria. Por defecto, toda la sesión;
 *   para datos que cambian seguido (stats.json) conviene un valor corto.
 */
export function useJson(url, { maxAge = Infinity } = {}) {
  const [state, setState] = useState({ url, data: null, error: null })

  useEffect(() => {
    if (!url) return
    let cancelled = false
    loadJson(url, maxAge)
      .then((data) => !cancelled && setState({ url, data, error: null }))
      .catch((error) => !cancelled && setState({ url, data: null, error }))
    return () => {
      cancelled = true
    }
  }, [url, maxAge])

  // Si la url cambió y aún no llega la respuesta nueva, no se muestran datos viejos
  const current = state.url === url
  const data = current ? state.data : null
  const error = current ? state.error : null
  return { data, error, loading: Boolean(url) && !data && !error }
}
