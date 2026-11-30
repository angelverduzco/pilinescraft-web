import { useMemo } from 'react'
import { STATS } from '../config.js'
import { summarize } from '../lib/stats.js'
import { useJson } from './useJson.js'

/** Jugadores de stats.json ya resumidos y ordenados por tiempo jugado (de mayor a menor). */
export function useStats() {
  const { data, error, loading } = useJson('/data/stats.json', { maxAge: STATS.maxAgeMs })

  const players = useMemo(
    () => (data?.players ?? []).map(summarize).sort((a, b) => b.playtimeTicks - a.playtimeTicks),
    [data],
  )
  const updatedAt = data?.updatedAt ? new Date(data.updatedAt) : null

  return { players, updatedAt, error, loading }
}
