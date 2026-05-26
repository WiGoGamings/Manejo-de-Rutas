import { Link } from 'react-router-dom'
import { patients } from '../data/mockData'

function PatientsPage() {
  return (
    <section className="panel">
      <h2>Pacientes</h2>
      <p className="lead">Selecciona un paciente para ver su detalle por ruta dinamica.</p>
      <div className="card-grid">
        {patients.map((patient) => (
          <article className="card" key={patient.id}>
            <h3>{patient.name}</h3>
            <p>Edad: {patient.age} anios</p>
            <p>Telefono: {patient.phone}</p>
            <Link to={`/pacientes/${patient.id}`} className="text-link">
              Ver perfil
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}

export default PatientsPage
