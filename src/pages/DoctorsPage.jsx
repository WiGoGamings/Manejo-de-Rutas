import { doctors } from '../data/mockData'

function DoctorsPage() {
  return (
    <section className="panel">
      <h2>Directorio Medico</h2>
      <p className="lead">Consulta especialidades y horarios disponibles.</p>
      <div className="card-grid">
        {doctors.map((doctor) => (
          <article className="card" key={doctor.id}>
            <h3>{doctor.name}</h3>
            <p>
              <strong>Especialidad:</strong> {doctor.specialty}
            </p>
            <p>
              <strong>Horario:</strong> {doctor.schedule}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default DoctorsPage
