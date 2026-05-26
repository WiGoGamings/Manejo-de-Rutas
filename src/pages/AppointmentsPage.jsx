import { Link, useNavigate } from 'react-router-dom'
import {
  appointments,
  getDoctorById,
  getPatientById,
} from '../data/mockData'

function AppointmentsPage() {
  const navigate = useNavigate()

  return (
    <section className="panel">
      <h2>Citas Medicas</h2>
      <p className="lead">
        Haz clic en una cita para entrar a su ruta dinamica o usa el boton para
        navegar programaticamente.
      </p>

      <div className="list-wrap">
        {appointments.map((appointment) => {
          const patient = getPatientById(appointment.patientId)
          const doctor = getDoctorById(appointment.doctorId)

          return (
            <article className="list-item" key={appointment.id}>
              <div>
                <p className="list-title">
                  {appointment.date} - {appointment.time}
                </p>
                <p>
                  {patient?.name} con {doctor?.name}
                </p>
              </div>
              <div className="list-actions">
                <Link to={`/citas/${appointment.id}`} className="text-link">
                  Ver detalle
                </Link>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => navigate(`/citas/${appointment.id}`)}
                >
                  Abrir
                </button>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default AppointmentsPage
