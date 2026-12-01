import { Navigate, useParams } from 'react-router'
import { playerPath } from '../config.js'

/** `/jugadores/:name` (ruta antigua en español) → `/players/:name`. */
export default function LegacyPlayerRedirect() {
  const { name } = useParams()
  return <Navigate to={playerPath(name)} replace />
}
