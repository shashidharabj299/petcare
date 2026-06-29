import { useEffect, useState } from 'react'
import api, { extractErrorMessage } from '../api/axios'
import Navbar from '../components/Navbar'
import StatusBadge from '../components/StatusBadge'

export default function AdminAppointmentsPage() {
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/api/appointments')
      .then((res) => setAppointments(res.data))
      .catch((err) => setError(extractErrorMessage(err)))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="app-shell">
      <Navbar />
      <div className="page">
        <div className="page-header">
          <div>
            <h1>All Appointments</h1>
            <p>Every booking across the clinic, regardless of vet or owner.</p>
          </div>
        </div>

        {error && <div className="banner-error">{error}</div>}

        {loading ? (
          <p className="loading-line">Loading…</p>
        ) : appointments.length === 0 ? (
          <div className="empty-state card">
            <div className="stamp">📅</div>
            <p>No appointments booked yet.</p>
          </div>
        ) : (
          <div className="list">
            {appointments.map((a) => (
              <div className="row-card" key={a.id}>
                <div className="row-main">
                  <div className="row-avatar">{a.petName.charAt(0).toUpperCase()}</div>
                  <div>
                    <div className="row-title">{a.petName} · {a.reason}</div>
                    <div className="row-sub">
                      {new Date(a.dateTime).toLocaleString()} · Owner: {a.ownerEmail}
                      {a.vetEmail ? ` · Vet: ${a.vetEmail}` : ' · Unassigned'}
                    </div>
                  </div>
                </div>
                <StatusBadge status={a.status} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}