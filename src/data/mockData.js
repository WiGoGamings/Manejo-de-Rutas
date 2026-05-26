export const doctors = [
  { id: 'd1', name: 'Dra. Ana Torres', specialty: 'Cardiologia', schedule: 'Lun-Vie 08:00 - 13:00' },
  { id: 'd2', name: 'Dr. Luis Herrera', specialty: 'Pediatria', schedule: 'Lun-Sab 10:00 - 16:00' },
  { id: 'd3', name: 'Dra. Sofia Mendez', specialty: 'Dermatologia', schedule: 'Mar-Vie 09:00 - 15:00' },
]

export const patients = [
  { id: 'p1', name: 'Camila Rios', age: 28, phone: '555-0191', email: 'camila.rios@mail.com' },
  { id: 'p2', name: 'Diego Salazar', age: 41, phone: '555-0123', email: 'diego.salazar@mail.com' },
  { id: 'p3', name: 'Mariana Cruz', age: 35, phone: '555-0144', email: 'mariana.cruz@mail.com' },
]

export const appointments = [
  {
    id: 'a100',
    patientId: 'p1',
    doctorId: 'd1',
    date: '2026-06-01',
    time: '09:00',
    reason: 'Chequeo anual',
    status: 'Confirmada',
  },
  {
    id: 'a101',
    patientId: 'p2',
    doctorId: 'd2',
    date: '2026-06-02',
    time: '11:30',
    reason: 'Control pediatrico familiar',
    status: 'Pendiente',
  },
  {
    id: 'a102',
    patientId: 'p3',
    doctorId: 'd3',
    date: '2026-06-03',
    time: '14:00',
    reason: 'Revision de piel',
    status: 'Confirmada',
  },
]

export function getDoctorById(doctorId) {
  return doctors.find((doctor) => doctor.id === doctorId)
}

export function getPatientById(patientId) {
  return patients.find((patient) => patient.id === patientId)
}

export function getAppointmentById(appointmentId) {
  return appointments.find((appointment) => appointment.id === appointmentId)
}
