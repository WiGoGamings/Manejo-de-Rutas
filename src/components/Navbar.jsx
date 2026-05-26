import { NavLink } from 'react-router-dom'

const navItems = [
  { to: '/', label: 'Inicio' },
  { to: '/doctores', label: 'Doctores' },
  { to: '/pacientes', label: 'Pacientes' },
  { to: '/citas', label: 'Citas' },
  { to: '/acerca', label: 'Acerca de' },
]

function Navbar() {
  return (
    <nav className="main-nav" aria-label="Navegacion principal">
      {navItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.to === '/'}
          className={({ isActive }) =>
            isActive ? 'nav-link nav-link-active' : 'nav-link'
          }
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  )
}

export default Navbar
