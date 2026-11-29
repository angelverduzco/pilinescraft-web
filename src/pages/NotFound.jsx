import { Link } from 'react-router'
import PageHeader from '../components/ui/PageHeader.jsx'

export default function NotFound() {
  return (
    <>
      <PageHeader
        emoji="☃️"
        title="404"
        subtitle="Este bloque no existe… quizá se lo llevó un creeper."
      />
      <div className="pb-16 text-center">
        <Link
          to="/"
          className="inline-block rounded-md bg-xmas-green px-5 py-2.5 font-pixel text-white shadow-block hover:bg-xmas-green-light"
        >
          Volver al inicio
        </Link>
      </div>
    </>
  )
}
