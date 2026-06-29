import { useEffect, useState } from 'react'
import api, { extractErrorMessage } from '../api/axios'
import Navbar from '../components/Navbar'
import StatusBadge from '../components/StatusBadge'

const emptyRecordForm = { diagnosis: '', treatment: '', prescription: '', notes: '' }

export default function VetDashboard() {
  const [tab, setTab] = useState('unassigned')
  const [unassigned, setUnassigned] = useState([])
  const [mine, setMine] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [busyId, setBusyId] = useState(null)

  const [recordModalAppt, setRecordModalAppt] = useState(null)
  const [recordForm, setRecordForm] = useState(emptyRecordForm)
  const [recordError, setRecordError] = useState('')
  const [submittingRecord, setSubmittingRecord] = useState(false)

  async function loadAll() {
    setLoading(true)
    try {
      const [unassignedRes, mineRes] = await Promise.all([
        api.get('/api/appointments/unassigned'),
        api.get('/api/appointments/vet-appointments'),
      ])
      setUnassigned(unassignedRes.data)
      setMine(mineRes.data)
    } catch (err) {
      setError(extractErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadAll() }, [])

  async function handleAssign(id) {
    setBusyId(id)
    try {
      await api.put(`/api/appointments/${id}/assign`)
      await loadAll()
      setTab('mine')
    } catch (err) {
      alert(extractErrorMessage(err))
    } finally {
      setBusyId(null)
    }
  }

  async function handleComplete(id) {
    setBusyId(id)
    try {
      await api.put(`/api/appointments/${id}/complete`)
      await loadAll()
    } catch (err) {
      alert(extractErrorMessage(err))
    } finally {
      setBusyId(null)
    }
  }

  async function handleCancel(id) {
    if (!confirm('Cancel this appointment?')) return
    setBusyId(id)
    try {
      await api.put(`/api/appointments/${id}/cancel`)
      await loadAll()
    } catch (err) {
      alert(extractErrorMessage(err))
    } finally {
      setBusyId(null)
    }
  }

  function openRecordModal(appt) {
    setRecordModalAppt(appt)
    setRecordForm(emptyRecordForm)
    setRecordError('')
  }

  function updateRecord(field) {
    return (e) => setRecordForm((f) => ({ ...f, [field]: e.target.value }))
  }

  async function handleRecordSubmit(e) {
    e.preventDefault()
    setRecordError('')
    setSubmittingRecord(true)
    try {
      await api.post('/api/medical-records', {
        appointmentId: recordModalAppt.id,
        ...recordForm,
      })
      setRecordModalAppt(null)
    } catch (err) {
      setRecordError(extractErrorMessage(err))
    } finally {
      setSubmittingRecord(false)
    }
  }

  const list = tab === 'unassigned' ? unassigned : mine

  return (
    <div className="app-shell">
      <Navbar />
      <div className="page">
        <div className="page-header">
          <div>
            <h1>Vet Dashboard</h1>
            <p>Claim new requests and manage the visits assigned to you.</p>
          </div>
        </div>

        {error && <div className="banner-error">{error}</div>}

        <div className="tabs">
          <button className={`tab-btn ${tab === 'unassigned' ? 'active' : ''}`} onClick={() => setTab('unassigned')}>
            Unassigned queue ({unassigned.length})
          </button>
          <button className={`tab-btn ${tab === 'mine' ? 'active' : ''}`} onClick={() => setTab('mine')}>
            My appointments ({mine.length})
          </button>
        </div>

        {loading ? (
          <p className="loading-line">Loading…</p>
        ) : list.length === 0 ? (
          <div className="empty-state card">
            <div className="stamp">🩺</div>
            <p>{tab === 'unassigned' ? 'No pending requests right now.' : 'No appointments assigned to you yet.'}</p>
          </div>
        ) : (
          <div className="list">
            {list.map((a) => (
              <div className="row-card" key={a.id}>
                <div className="row-main">
                  <div className="row-avatar">{a.petName.charAt(0).toUpperCase()}</div>
                  <div>
                    <div className="row-title">{a.petName} · {a.reason}</div>
                    <div className="row-sub">
                      {new Date(a.dateTime).toLocaleString()} · Owner: {a.ownerEmail}
                    </div>
                  </div>
                </div>
                <div className="row-actions" style={{ alignItems: 'center' }}>
                  <StatusBadge status={a.status} />

                  {tab === 'unassigned' && (
                    <button className="btn btn-primary btn-sm" disabled={busyId === a.id} onClick={() => handleAssign(a.id)}>
                      Claim
                    </button>
                  )}

                  {tab === 'mine' && a.status === 'CONFIRMED' && (
                    <>
                      <button className="btn btn-primary btn-sm" disabled={busyId === a.id} onClick={() => handleComplete(a.id)}>
                        Mark complete
                      </button>
                      <button className="btn btn-outline btn-sm" disabled={busyId === a.id} onClick={() => handleCancel(a.id)}>
                        Cancel
                      </button>
                    </>
                  )}

                  {tab === 'mine' && a.status === 'COMPLETED' && (
                    <button className="btn btn-clay btn-sm" onClick={() => openRecordModal(a)}>
                      Write medical record
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {recordModalAppt && (
        <div className="modal-overlay" onClick={() => setRecordModalAppt(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Medical record — {recordModalAppt.petName}</h2>
              <button className="modal-close" onClick={() => setRecordModalAppt(null)}>×</button>
            </div>

            {recordError && <div className="banner-error">{recordError}</div>}

            <form onSubmit={handleRecordSubmit}>
              <div className="field">
                <label>Diagnosis</label>
                <textarea rows={2} value={recordForm.diagnosis} onChange={updateRecord('diagnosis')} required />
              </div>
              <div className="field">
                <label>Treatment</label>
                <textarea rows={2} value={recordForm.treatment} onChange={updateRecord('treatment')} required />
              </div>
              <div className="field">
                <label>Prescription</label>
                <textarea rows={2} value={recordForm.prescription} onChange={updateRecord('prescription')} />
              </div>
              <div className="field">
                <label>Notes</label>
                <textarea rows={2} value={recordForm.notes} onChange={updateRecord('notes')} />
              </div>

              <button className="btn btn-primary btn-block" type="submit" disabled={submittingRecord}>
                {submittingRecord ? 'Saving…' : 'Save record'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}