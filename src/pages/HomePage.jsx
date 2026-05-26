import { Link } from 'react-router-dom'
import { appointments, doctors, patients } from '../data/mockData'

function HomePage() {
  return (
    <section className="panel hero-panel">
      <p className="kicker">Workshop React Router</p>
      <h2>Organiza citas, pacientes y doctores en un solo flujo</h2>
      <p className="lead">
        Esta plataforma demuestra rutas estaticas y dinamicas usando react-router-dom,
        con navegacion entre vistas y parametros en URL.
      </p>

      <div className="stats-grid">
        <article className="stat-card">
          <strong>{doctors.length}</strong>
          <span>Doctores activos</span>
        </article>
        <article className="stat-card">
          <strong>{patients.length}</strong>
          <span>Pacientes registrados</span>
        </article>
        <article className="stat-card">
          <strong>{appointments.length}</strong>
          <span>Citas programadas</span>
        </article>
      </div>

      <div className="cta-row">
        <Link to="/citas" className="btn btn-primary">
          Ver citas
        </Link>
        <Link to="/pacientes" className="btn btn-ghost">
          Ir a pacientes
        </Link>
      </div>
    </section>
  )
}

export default HomePage
