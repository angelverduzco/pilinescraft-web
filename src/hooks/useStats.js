import { useMemo } from 'react'
import { summarize } from '../lib/stats.js'
import { useJson } from './useJson.js'

const STATS_MAX_AGE = 60_000 // stats.json se actualiza seguido en S3; se reutiliza 1 min como máximo

/** Jugadores de stats.json ya resumidos y ordenados por tiempo jugado (de mayor a menor). */
export function useStats() {
  const { data, error, loading } = useJson('/data/stats.json', { maxAge: STATS_MAX_AGE })

  const players = useMemo(
    () => (data?.players ?? []).map(summarize).sort((a, b) => b.playtimeTicks - a.playtimeTicks),
    [data],
  )
  const updatedAt = data?.updatedAt ? new Date(data.updatedAt) : null

  return { players, updatedAt, error, loading }
}
