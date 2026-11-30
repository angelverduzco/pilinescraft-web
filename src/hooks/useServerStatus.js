import { useEffect, useRef, useState } from 'react'
import { STATUS } from '../config.js'

const STATUS_URL = '/data/status.json'

/**
 * Lee /data/status.json (lo publica el servidor) y lo normaliza. Formato esperado:
 * { online, players: { online, max, list: [{ name, uuid }] }, version, motd, updatedAt (ISO) }
 */
async function fetchStatus() {
  const res = await fetch(STATUS_URL, { cache: 'no-cache' })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const raw = await res.json()

  const parsed = raw.updatedAt ? new Date(raw.updatedAt).getTime() : NaN
  return {
    status: {
      online: typeof raw.online === 'boolean' ? raw.online : null,
      players: {
        online: raw.players?.online ?? 0,
        max: raw.players?.max ?? 0,
        list: (raw.players?.list ?? []).map((p) => ({ name: p.name, uuid: p.uuid })),
      },
      version: raw.version ?? null,
      motd: typeof raw.motd === 'string' ? raw.motd.trim() : '',
    },
    updatedAt: Number.isNaN(parsed) ? null : parsed,
  }
}

/** Un dato viejo ya no es fiable: se conserva la información pero el estado pasa a "desconocido". */
const asStale = (status) => ({ ...status, online: null })

/**
 * Estado del servidor, con refresco automático (pausado si la pestaña está oculta).
 * `source`: 'live' (dato reciente) · 'stale' (dato viejo, o se perdió la conexión con status.json)
 * · 'error' (no hay ningún dato).
 */
export function useServerStatus() {
  const [state, setState] = useState({ status: null, source: null, updatedAt: null, loading: true })
  const lastLoad = useRef(0)

  useEffect(() => {
    let cancelled = false
    let timer = 0

    const load = async () => {
      lastLoad.current = Date.now()
      let next
      try {
        const { status, updatedAt } = await fetchStatus()
        const stale = updatedAt !== null && Date.now() - updatedAt > STATUS.staleAfterMs
        next = stale
          ? { status: asStale(status), source: 'stale', updatedAt, loading: false }
          : { status, source: 'live', updatedAt, loading: false }
      } catch {
        // Falló la lectura: se conserva el último dato como "desactualizado" si lo hay
        next = (prev) =>
          prev.status
            ? { ...prev, status: asStale(prev.status), source: 'stale', loading: false }
            : { status: null, source: 'error', updatedAt: null, loading: false }
      }
      if (!cancelled) setState(next)
    }

    const schedule = () => {
      timer = setTimeout(async () => {
        if (!document.hidden) await load()
        if (!cancelled) schedule()
      }, STATUS.refreshMs)
    }

    // Al volver a la pestaña, refresca si el dato ya está viejo
    const onVisible = () => {
      if (!document.hidden && Date.now() - lastLoad.current > STATUS.refreshMs) load()
    }

    load()
    schedule()
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      cancelled = true
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [])

  return state
}
