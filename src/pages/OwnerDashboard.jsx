import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/axios'
import Navbar from "../components/Navbar";
import { useAuth } from '../context/AuthContext'

export default function OwnerDashboard() {
  const { user } = useAuth()
  const [pets, setPets] = useState([])
  const [appointments, setAppointments] = useState([])

  useEffect(() => {
    api.get('/api/pets/my-pets').then((res) => setPets(res.data)).catch(() => {})
    api.get('/api/appointments/my-appointments').then((res) => setAppointments(res.data)).catch(() => {})
  }, [])

  const upcoming = appointments.filter((a) => a.status === 'PENDING' || a.status === 'CONFIRMED').length

  return (
    <div className="app-shell">
      <Navbar />
      <div className="page">
        <div className="page-header">
          <div>
            <h1>Welcome back, {user?.name?.split(' ')[0]}</h1>
            <p>Here's what's happening with your pets.</p>
          </div>
        </div>

        <div className="grid grid-3" style={{ marginBottom: 30 }}>
          <div className="stat-card">
            <div className="num">{pets.length}</div>
            <div className="label">Registered pets</div>
          </div>
          <div className="stat-card">
            <div className="num">{upcoming}</div>
            <div className="label">Upcoming visits</div>
          </div>
          <div className="stat-card">
            <div className="num">{appointments.filter((a) => a.status === 'COMPLETED').length}</div>
            <div className="label">Completed visits</div>
          </div>
        </div>

        <div className="section-title">Quick actions</div>
        <div className="grid grid-3">
          <Link to="/pets" className="dash-link-card">
            <div className="icon">🐾</div>
            <h3>My Pets</h3>
            <p>Add a new pet or update an existing profile.</p>
          </Link>
          <Link to="/appointments" className="dash-link-card">
            <div className="icon">📅</div>
            <h3>Appointments</h3>
            <p>Book a visit or check the status of an existing one.</p>
          </Link>
          <Link to="/records" className="dash-link-card">
            <div className="icon">📋</div>
            <h3>Medical Records</h3>
            <p>Review diagnosis and treatment history per pet.</p>
          </Link>
        </div>
      </div>
    </div>
  )
}
