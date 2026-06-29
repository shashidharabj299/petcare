import { useEffect, useState } from 'react'
import api, { extractErrorMessage } from '../api/axios'
import Navbar from '../components/Navbar'

const emptyForm = {
  name: '', species: '', breed: '', age: '', gender: '',
  weight: '', allergies: '', vaccinated: false,
}

export default function PetsPage() {
  const [pets, setPets] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function loadPets() {
    setLoading(true)
    try {
      const res = await api.get('/api/pets/my-pets')
      setPets(res.data)
    } catch (err) {
      setError(extractErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadPets() }, [])

  function openAdd() {
    setEditingId(null)
    setForm(emptyForm)
    setFormError('')
    setModalOpen(true)
  }

  function openEdit(pet) {
    setEditingId(pet.id)
    setForm({
      name: pet.name, species: pet.species, breed: pet.breed || '',
      age: pet.age, gender: pet.gender || '', weight: pet.weight ?? '',
      allergies: pet.allergies || '', vaccinated: !!pet.vaccinated,
    })
    setFormError('')
    setModalOpen(true)
  }

  function update(field) {
    return (e) => {
      const value = field === 'vaccinated' ? e.target.checked : e.target.value
      setForm((f) => ({ ...f, [field]: value }))
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setFormError('')
    setSubmitting(true)

    const payload = {
      ...form,
      age: form.age === '' ? null : Number(form.age),
      weight: form.weight === '' ? null : Number(form.weight),
    }

    try {
      if (editingId) {
        await api.put(`/api/pets/${editingId}`, payload)
      } else {
        await api.post('/api/pets', payload)
      }
      setModalOpen(false)
      loadPets()
    } catch (err) {
      setFormError(extractErrorMessage(err))
    } finally {
      setSubmitting(false)
    }
  }

  async function handleDelete(id) {
    if (!confirm('Remove this pet record? This cannot be undone.')) return
    try {
      await api.delete(`/api/pets/${id}`)
      loadPets()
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
            <h1>My Pets</h1>
            <p>Profiles your vet uses for every visit.</p>
          </div>
          <button className="btn btn-clay" onClick={openAdd}>+ Add a pet</button>
        </div>

        {error && <div className="banner-error">{error}</div>}

        {loading ? (
          <p className="loading-line">Loading pets…</p>
        ) : pets.length === 0 ? (
          <div className="empty-state card">
            <div className="stamp">🐾</div>
            <p>No pets yet. Add your first pet to start booking visits.</p>
          </div>
        ) : (
          <div className="list">
            {pets.map((pet) => (
              <div className="row-card" key={pet.id}>
                <div className="row-main">
                  <div className="row-avatar">{pet.name.charAt(0).toUpperCase()}</div>
                  <div>
                    <div className="row-title">{pet.name}</div>
                    <div className="row-sub">
                      {pet.species}{pet.breed ? ` · ${pet.breed}` : ''}{pet.age != null ? ` · ${pet.age} yrs` : ''}
                      {pet.vaccinated ? ' · Vaccinated' : ''}
                    </div>
                  </div>
                </div>
                <div className="row-actions">
                  <button className="btn btn-outline btn-sm" onClick={() => openEdit(pet)}>Edit</button>
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(pet.id)}>Delete</button>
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
              <h2>{editingId ? 'Edit pet' : 'Add a pet'}</h2>
              <button className="modal-close" onClick={() => setModalOpen(false)}>×</button>
            </div>

            {formError && <div className="banner-error">{formError}</div>}

            <form onSubmit={handleSubmit}>
              <div className="field-row">
                <div className="field">
                  <label>Name</label>
                  <input value={form.name} onChange={update('name')} required />
                </div>
                <div className="field">
                  <label>Species</label>
                  <input value={form.species} onChange={update('species')} placeholder="Dog, Cat…" required />
                </div>
              </div>

              <div className="field-row">
                <div className="field">
                  <label>Breed</label>
                  <input value={form.breed} onChange={update('breed')} />
                </div>
                <div className="field">
                  <label>Gender</label>
                  <input value={form.gender} onChange={update('gender')} placeholder="Male / Female" />
                </div>
              </div>

              <div className="field-row">
                <div className="field">
                  <label>Age (years)</label>
                  <input type="number" min="0" value={form.age} onChange={update('age')} required />
                </div>
                <div className="field">
                  <label>Weight (kg)</label>
                  <input type="number" min="0" step="0.1" value={form.weight} onChange={update('weight')} />
                </div>
              </div>

              <div className="field">
                <label>Allergies</label>
                <input value={form.allergies} onChange={update('allergies')} placeholder="None" />
              </div>

              <div className="field" style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <input
                  type="checkbox"
                  id="vaccinated"
                  checked={form.vaccinated}
                  onChange={update('vaccinated')}
                  style={{ width: 'auto' }}
                />
                <label htmlFor="vaccinated" style={{ margin: 0 }}>Vaccinated</label>
              </div>

              <button className="btn btn-primary btn-block" type="submit" disabled={submitting}>
                {submitting ? 'Saving…' : editingId ? 'Save changes' : 'Add pet'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
