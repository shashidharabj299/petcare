import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api, { extractErrorMessage } from '../api/axios'
import Navbar from '../components/Navbar'

const emptyForm = { name: '', email: '', password: '' }

export default function AdminDashboard() {
  const [vets, setVets] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [formError, setFormError] = useState('')
  const [formSuccess, setFormSuccess] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function loadVets() {
    setLoading(true)
    try {
      const res = await api.get('/api/admin/vets')
      setVets(res.data)
    } catch (err) {
      setError(extractErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadVets() }, [])

  function update(field) {
    return (e) => setForm((f) => ({ ...f, [field]: e.target.value }))
  }

  function openModal() {
    setForm(emptyForm)
    setFormError('')
    setFormSuccess('')
    setModalOpen(true)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setFormError('')
    setSubmitting(true)
    try {
      const res = await api.post('/api/admin/create-vet', { ...form, role: 'VET' })
      if (res.data === 'Email already exists') {
        setFormError(res.data)
        return
      }
      setFormSuccess('Vet account created.')
      setForm(emptyForm)
      loadVets()
    } catch (err) {
      setFormError(extractErrorMessage(err))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="app-shell">
      <Navbar />
      <div className="page">
        <div className="page-header">
          <div>
            <h1>Admin Dashboard</h1>
            <p>Manage vet accounts and oversee all appointments.</p>
          </div>
          <button className="btn btn-clay" onClick={openModal}>+ Add a vet</button>
        </div>

        <div className="grid grid-3" style={{ marginBottom: 30 }}>
          <div className="stat-card">
            <div className="num">{vets.length}</div>
            <div className="label">Registered vets</div>
          </div>
          <Link to="/admin/appointments" className="dash-link-card">
            <div className="icon">📅</div>
            <h3>All appointments</h3>
            <p>View every booking across the clinic.</p>
          </Link>
        </div>

        {error && <div className="banner-error">{error}</div>}

        <div className="section-title">Vets</div>
        {loading ? (
          <p className="loading-line">Loading vets…</p>
        ) : vets.length === 0 ? (
          <div className="empty-state card">
            <div className="stamp">🩺</div>
            <p>No vet accounts yet — create the first one.</p>
          </div>
        ) : (
          <div className="list">
            {vets.map((email) => (
              <div className="row-card" key={email}>
                <div className="row-main">
                  <div className="row-avatar">{email.charAt(0).toUpperCase()}</div>
                  <div className="row-title">{email}</div>
                </div>
                <span className="badge badge-vet">VET</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {modalOpen && (
        <div className="modal-overlay" onClick={() => setModalOpen(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Add a vet</h2>
              <button className="modal-close" onClick={() => setModalOpen(false)}>×</button>
            </div>

            {formError && <div className="banner-error">{formError}</div>}
            {formSuccess && <div className="banner-success">{formSuccess}</div>}

            <form onSubmit={handleSubmit}>
              <div className="field">
                <label>Full name</label>
                <input value={form.name} onChange={update('name')} required />
              </div>
              <div className="field">
                <label>Email</label>
                <input type="email" value={form.email} onChange={update('email')} required />
              </div>
              <div className="field">
                <label>Temporary password</label>
                <input type="password" value={form.password} onChange={update('password')} required />
              </div>

              <button className="btn btn-primary btn-block" type="submit" disabled={submitting}>
                {submitting ? 'Creating…' : 'Create vet account'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}