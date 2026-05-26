import { Link, useParams } from 'react-router-dom'
import { getPatientById } from '../data/mockData'

function PatientDetailPage() {
  const { patientId } = useParams()
  const patient = getPatientById(patientId)

  if (!patient) {
    return (
      <section className="panel">
        <h2>Paciente no encontrado</h2>
        <p className="lead">No existe un registro para el ID: {patientId}</p>
        <Link to="/pacientes" className="btn btn-ghost">
          Volver a pacientes
        </Link>
      </section>
    )
  }

  return (
    <section className="panel">
      <h2>Ficha de Paciente</h2>
      <article className="detail-card">
        <p>
          <strong>ID:</strong> {patient.id}
        </p>
        <p>
          <strong>Nombre:</strong> {patient.name}
        </p>
        <p>
          <strong>Edad:</strong> {patient.age} anios
        </p>
        <p>
          <strong>Telefono:</strong> {patient.phone}
        </p>
        <p>
          <strong>Email:</strong> {patient.email}
        </p>
      </article>
      <Link to="/pacientes" className="btn btn-ghost">
        Regresar
      </Link>
    </section>
  )
}

export default PatientDetailPage
