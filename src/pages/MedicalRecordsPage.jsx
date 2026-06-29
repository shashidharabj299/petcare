import { useEffect, useState } from 'react'
import api, { extractErrorMessage } from '../api/axios'
import Navbar from '../components/Navbar'

export default function MedicalRecordsPage() {
  const [pets, setPets] = useState([])
  const [selectedPetId, setSelectedPetId] = useState('')
  const [records, setRecords] = useState([])
  const [loadingPets, setLoadingPets] = useState(true)
  const [loadingRecords, setLoadingRecords] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/api/pets/my-pets')
      .then((res) => {
        setPets(res.data)
        if (res.data.length > 0) setSelectedPetId(String(res.data[0].id))
      })
      .catch((err) => setError(extractErrorMessage(err)))
      .finally(() => setLoadingPets(false))
  }, [])

  useEffect(() => {
    if (!selectedPetId) return
    setLoadingRecords(true)
    api.get(`/api/medical-records/pet/${selectedPetId}`)
      .then((res) => setRecords(res.data))
      .catch((err) => setError(extractErrorMessage(err)))
      .finally(() => setLoadingRecords(false))
  }, [selectedPetId])

  return (
    <div className="app-shell">
      <Navbar />
      <div className="page">
        <div className="page-header">
          <div>
            <h1>Medical Records</h1>
            <p>Diagnosis, treatment, and prescription history written by your vet.</p>
          </div>
        </div>

        {error && <div className="banner-error">{error}</div>}

        {loadingPets ? (
          <p className="loading-line">Loading pets…</p>
        ) : pets.length === 0 ? (
          <div className="empty-state card">
            <div className="stamp">📋</div>
            <p>Add a pet to start building a medical history.</p>
          </div>
        ) : (
          <>
            <div className="field" style={{ maxWidth: 280, marginBottom: 24 }}>
              <label>Select pet</label>
              <select value={selectedPetId} onChange={(e) => setSelectedPetId(e.target.value)}>
                {pets.map((p) => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>

            {loadingRecords ? (
              <p className="loading-line">Loading records…</p>
            ) : records.length === 0 ? (
              <div className="empty-state card">
                <div className="stamp">📋</div>
                <p>No medical records for this pet yet — they appear here after a completed visit.</p>
              </div>
            ) : (
              <div className="list">
                {records.map((r) => (
                  <div className="card" key={r.id}>
                    <div className="page-header" style={{ marginBottom: 12 }}>
                      <div>
                        <h3 style={{ fontSize: 16 }}>{r.diagnosis}</h3>
                        <p style={{ margin: '4px 0 0' }}>
                          {new Date(r.recordDate).toLocaleString()} · Dr. {r.vetEmail}
                        </p>
                      </div>
                    </div>
                    <div className="grid grid-2">
                      <div>
                        <div className="section-title">Treatment</div>
                        <p style={{ margin: 0, fontSize: 14 }}>{r.treatment}</p>
                      </div>
                      <div>
                        <div className="section-title">Prescription</div>
                        <p style={{ margin: 0, fontSize: 14 }}>{r.prescription || '—'}</p>
                      </div>
                    </div>
                    {r.notes && (
                      <div style={{ marginTop: 14 }}>
                        <div className="section-title">Notes</div>
                        <p style={{ margin: 0, fontSize: 14 }}>{r.notes}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}