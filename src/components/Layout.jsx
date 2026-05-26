import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'

function Layout() {
  return (
    <div className="app-shell">
      <header className="top-bar">
        <div>
          <p className="kicker">Plataforma Clinica</p>
          <h1>Gestion de Citas Medicas</h1>
        </div>
      </header>
      <Navbar />
      <main className="content-area">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
