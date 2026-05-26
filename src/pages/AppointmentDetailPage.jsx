import { Link, useParams } from 'react-router-dom'
import {
  getAppointmentById,
  getDoctorById,
  getPatientById,
} from '../data/mockData'

function AppointmentDetailPage() {
  const { appointmentId } = useParams()
  const appointment = getAppointmentById(appointmentId)

  if (!appointment) {
    return (
      <section className="panel">
        <h2>Cita no encontrada</h2>
        <p className="lead">No existe una cita con el ID: {appointmentId}</p>
        <Link to="/citas" className="btn btn-ghost">
          Volver a citas
        </Link>
      </section>
    )
  }

  const patient = getPatientById(appointment.patientId)
  const doctor = getDoctorById(appointment.doctorId)

  return (
    <section className="panel">
      <h2>Detalle de Cita</h2>
      <article className="detail-card">
        <p>
          <strong>ID:</strong> {appointment.id}
        </p>
        <p>
          <strong>Fecha:</strong> {appointment.date}
        </p>
        <p>
          <strong>Hora:</strong> {appointment.time}
        </p>
        <p>
          <strong>Paciente:</strong> {patient?.name}
        </p>
        <p>
          <strong>Doctor:</strong> {doctor?.name} ({doctor?.specialty})
        </p>
        <p>
          <strong>Motivo:</strong> {appointment.reason}
        </p>
        <p>
          <strong>Estado:</strong> {appointment.status}
        </p>
      </article>
      <div className="cta-row">
        <Link to="/citas" className="btn btn-ghost">
          Regresar
        </Link>
        <Link to={`/pacientes/${appointment.patientId}`} className="btn btn-primary">
          Ver paciente
        </Link>
      </div>
    </section>
  )
}

export default AppointmentDetailPage
