import { useEffect, useState } from 'react'
import api, { extractErrorMessage } from '../api/axios'
import Navbar from "../components/Navbar";
import StatusBadge from "../components/StatusBadge";

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState([])
  const [pets, setPets] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState({ petId: '', dateTime: '', reason: '' })
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function loadAll() {
    setLoading(true)
    try {
      const [apptRes, petRes] = await Promise.all([
        api.get('/api/appointments/my-appointments'),
        api.get('/api/pets/my-pets'),
      ])
      setAppointments(apptRes.data)
      setPets(petRes.data)
    } catch (err) {
      setError(extractErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadAll() }, [])

  function openModal() {
    setForm({ petId: pets[0]?.id ?? '', dateTime: '', reason: '' })
    setFormError('')
    setModalOpen(true)
  }

  function update(field) {
    return (e) => setForm((f) => ({ ...f, [field]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setFormError('')
    setSubmitting(true)

    try {
      await api.post('/api/appointments', {
        petId: Number(form.petId),
        dateTime: form.dateTime,
        reason: form.reason,
      })
      setModalOpen(false)
      loadAll()
    } catch (err) {
      setFormError(extractErrorMessage(err))
    } finally {
      setSubmitting(false)
    }
  }

  async function handleCancel(id) {
    if (!confirm('Cancel this appointment?')) return
    try {
      await api.put(`/api/appointments/${id}/cancel`)
      loadAll()
    } catch (err) {
      alert(extractErrorMessage(err))
    }
  }

  return (
    <div className="app-shell">
      <Navbar />
      <div className="page">
        <div className="page-header">
          <div>
            <h1>Appointments</h1>
            <p>Book a visit and track its status from request to completion.</p>
          </div>
          <button
            className="btn btn-clay"
            onClick={openModal}
            disabled={pets.length === 0}
            title={pets.length === 0 ? 'Add a pet first' : ''}
          >
            + Book appointment
          </button>
        </div>

        {error && <div className="banner-error">{error}</div>}

        {pets.length === 0 && !loading && (
          <div className="banner-error">Add a pet before booking an appointment.</div>
        )}

        {loading ? (
          <p className="loading-line">Loading appointments…</p>
        ) : appointments.length === 0 ? (
          <div className="empty-state card">
            <div className="stamp">📅</div>
            <p>No appointments yet. Book one when you're ready.</p>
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
                      {new Date(a.dateTime).toLocaleString()}
                      {a.vetEmail ? ` · Vet: ${a.vetEmail}` : ' · Awaiting vet assignment'}
                    </div>
                  </div>
                </div>
                <div className="row-actions" style={{ alignItems: 'center' }}>
                  <StatusBadge status={a.status} />
                  {(a.status === 'PENDING' || a.status === 'CONFIRMED') && (
                    <button className="btn btn-outline btn-sm" onClick={() => handleCancel(a.id)}>Cancel</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {modalOpen && (
        <div className="modal-overlay" onClick={() => setModalOpen(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Book appointment</h2>
              <button className="modal-close" onClick={() => setModalOpen(false)}>×</button>
            </div>

            {formError && <div className="banner-error">{formError}</div>}

            <form onSubmit={handleSubmit}>
              <div className="field">
                <label>Pet</label>
                <select value={form.petId} onChange={update('petId')} required>
                  {pets.map((p) => (
                    <option key={p.id} value={p.id}>{p.name} ({p.species})</option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label>Date &amp; time</label>
                <input
                  type="datetime-local"
                  value={form.dateTime}
                  onChange={update('dateTime')}
                  required
                />
              </div>

              <div className="field">
                <label>Reason for visit</label>
                <textarea
                  rows={3}
                  value={form.reason}
                  onChange={update('reason')}
                  placeholder="Annual checkup, limping on left leg, etc."
                  required
                />
              </div>

              <button className="btn btn-primary btn-block" type="submit" disabled={submitting}>
                {submitting ? 'Booking…' : 'Book appointment'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
