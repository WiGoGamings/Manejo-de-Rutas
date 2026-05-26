import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import AboutPage from './pages/AboutPage'
import AppointmentDetailPage from './pages/AppointmentDetailPage'
import AppointmentsPage from './pages/AppointmentsPage'
import DoctorsPage from './pages/DoctorsPage'
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'
import PatientDetailPage from './pages/PatientDetailPage'
import PatientsPage from './pages/PatientsPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="doctores" element={<DoctorsPage />} />
        <Route path="pacientes" element={<PatientsPage />} />
        <Route path="pacientes/:patientId" element={<PatientDetailPage />} />
        <Route path="citas" element={<AppointmentsPage />} />
        <Route path="citas/:appointmentId" element={<AppointmentDetailPage />} />
        <Route path="acerca" element={<AboutPage />} />
        <Route path="inicio" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
