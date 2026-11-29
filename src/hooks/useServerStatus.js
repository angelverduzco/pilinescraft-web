import { useEffect, useRef, useState } from 'react'
import { SERVER, STATUS } from '../config.js'

const CACHE_KEY = 'pilinescraft:status'

/** Normaliza la respuesta de mcsrvstat v3 a la forma que usa la web. */
function normalize(raw) {
  return {
    online: Boolean(raw.online),
    players: {
      online: raw.players?.online ?? 0,
      max: raw.players?.max ?? 0,
      list: (raw.players?.list ?? []).map((p) => ({ name: p.name, uuid: p.uuid })),
    },
    version: raw.version ?? null,
    motd: (raw.motd?.clean ?? []).join(' ').trim(),
  }
}

async function fetchLive() {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), STATUS.timeoutMs)
  try {
    const res = await fetch(`${STATUS.api}/${encodeURIComponent(SERVER.ip)}`, {
      signal: controller.signal,
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    return normalize(await res.json())
  } finally {
    clearTimeout(timer)
  }
}

function readCache() {
  try {
    const cached = JSON.parse(localStorage.getItem(CACHE_KEY))
    if (cached?.status)
      return { status: cached.status, source: 'cache', updatedAt: cached.updatedAt }
  } catch {
    // localStorage no disponible o JSON corrupto: se ignora
  }
  return null
}

function writeCache(status, updatedAt) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ status, updatedAt }))
  } catch {
    // modo privado o cuota llena: no es crítico
  }
}

async function readFallback() {
  try {
    const res = await fetch('/data/status-fallback.json')
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const { updatedAt, ...status } = await res.json()
    return { status, source: 'fallback', updatedAt: updatedAt ?? null }
  } catch {
    return { status: null, source: 'error', updatedAt: null }
  }
}

/**
 * Estado del servidor con refresco automático (pausado si la pestaña está oculta).
 * `source`: 'live' (API) · 'cache' (último dato bueno guardado) · 'fallback' (JSON estático) · 'error'.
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
        const status = await fetchLive()
        const updatedAt = Date.now()
        writeCache(status, updatedAt)
        next = { status, source: 'live', updatedAt }
      } catch {
        next = readCache() ?? (await readFallback())
      }
      if (!cancelled) setState({ ...next, loading: false })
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
