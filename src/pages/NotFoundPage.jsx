import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <section className="panel">
      <h2>Error 404</h2>
      <p className="lead">La ruta que intentaste visitar no existe.</p>
      <Link to="/" className="btn btn-primary">
        Volver al inicio
      </Link>
    </section>
  )
}

export default NotFoundPage
