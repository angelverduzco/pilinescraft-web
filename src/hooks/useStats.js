import { useMemo } from 'react'
import { summarize } from '../lib/stats.js'
import { useJson } from './useJson.js'

/** Jugadores de stats.json ya resumidos y ordenados por tiempo jugado (de mayor a menor). */
export function useStats() {
  const { data, error, loading } = useJson('/data/stats.json')

  const players = useMemo(
    () => (data?.players ?? []).map(summarize).sort((a, b) => b.playtimeTicks - a.playtimeTicks),
    [data],
  )

  return { players, error, loading }
}
