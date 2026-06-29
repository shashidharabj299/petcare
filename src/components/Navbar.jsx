import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  if (!user) return null

  function handleLogout() {
    logout()
    navigate('/login')
  }

  const linksByRole = {
    OWNER: [
      { to: '/', label: 'Dashboard' },
      { to: '/pets', label: 'My Pets' },
      { to: '/appointments', label: 'Appointments' },
      { to: '/records', label: 'Records' },
    ],
    VET: [
      { to: '/', label: 'Dashboard' },
      { to: '/vet/appointments', label: 'Appointments' },
    ],
    ADMIN: [
      { to: '/', label: 'Dashboard' },
      { to: '/admin/vets', label: 'Manage Vets' },
      { to: '/admin/appointments', label: 'All Appointments' },
    ],
  }

  const links = linksByRole[user.role] || []

  return (
    <header className="topbar">
      <div className="brand">
        <span className="brand-mark">🐾</span>
        Petcare
      </div>

      <nav className="nav-links">
        {links.map((l) => (
          <NavLink key={l.to} to={l.to} end={l.to === '/'}>
            {l.label}
          </NavLink>
        ))}
      </nav>

      <div className="user-chip">
        <span>{user.name}</span>
        <span className="role-tag">{user.role}</span>
        <button className="logout-btn" onClick={handleLogout}>Log out</button>
      </div>
    </header>
  )
}
