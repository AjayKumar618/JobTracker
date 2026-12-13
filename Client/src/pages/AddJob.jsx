import { useEffect, useState } from 'react'
import { createApplication, getApplication, updateApplication } from '../services/api.js'

const STATUSES = ['Applied', 'Interviewing', 'Offer', 'Rejected']

function today() {
  const date = new Date()
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset())
  return date.toISOString().slice(0, 10)
}

function AddJob({ editingId, onSuccess }) {
  const [form, setForm] = useState({
    company: '',
    role: '',
    status: 'Applied',
    dateApplied: today(),
    notes: '',
  })
  const [error, setError] = useState('')
  const [loadFailed, setLoadFailed] = useState(false)
  const [loading, setLoading] = useState(Boolean(editingId))
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!editingId) return undefined

    let cancelled = false
    getApplication(editingId)
      .then((application) => {
        if (cancelled) return
        setForm({
          company: application.company || '',
          role: application.role || '',
          status: application.status || 'Applied',
          dateApplied: application.dateApplied
            ? new Date(application.dateApplied).toISOString().slice(0, 10)
            : today(),
          notes: application.notes || '',
        })
      })
      .catch((requestError) => {
        if (!cancelled) {
          setError(requestError.message)
          setLoadFailed(true)
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [editingId])

  function updateField(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  async function submit(event) {
    event.preventDefault()
    setSaving(true)
    setError('')

    try {
      if (editingId) {
        await updateApplication(editingId, form)
      } else {
        await createApplication(form)
      }
      onSuccess(editingId ? 'Application updated successfully.' : 'Application added successfully.')
      window.location.hash = '/applications'
    } catch (requestError) {
      setError(requestError.message)
      setSaving(false)
    }
  }

  return (
    <section className="page add-job-page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">Keep your search organized</p>
          <h1>{editingId ? 'Edit application' : 'Add a job'}</h1>
          <p className="page-subtitle">
            {editingId ? 'Update the details and keep your pipeline current.' : 'Capture the details now, and keep every opportunity in one place.'}
          </p>
        </div>
        <a className="text-link" href="#/applications">← Back to applications</a>
      </div>
      {error && <p className="error-message" role="alert">{error}</p>}
      {loading ? (
        <p className="empty-state" role="status" aria-busy="true">Loading application...</p>
      ) : loadFailed ? (
        <div className="form-load-error empty-state">
          <p>We couldn't load this application. Return to your applications and try again.</p>
          <a className="button-link" href="#/applications">View applications</a>
        </div>
      ) : (
        <form className="job-form" onSubmit={submit} aria-busy={saving}>
          <label>
            <span>Company <span className="required-indicator" aria-hidden="true">*</span></span>
            <input name="company" value={form.company} onChange={updateField} required />
          </label>
          <label>
            <span>Role <span className="required-indicator" aria-hidden="true">*</span></span>
            <input name="role" value={form.role} onChange={updateField} required />
          </label>
          <label>
            <span>Status</span>
            <select name="status" value={form.status} onChange={updateField}>
              {STATUSES.map((status) => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </label>
          <label>
            <span>Date applied</span>
            <input
              type="date"
              name="dateApplied"
              value={form.dateApplied}
              onChange={updateField}
            />
          </label>
          <label className="job-form__notes">
            <span>Notes</span>
            <textarea name="notes" value={form.notes} onChange={updateField} rows="4" />
          </label>
          <button type="submit" disabled={saving}>
            {saving ? 'Saving...' : editingId ? 'Save changes' : 'Add application'}
          </button>
          {saving && <span className="form-saving" role="status">Saving your application...</span>}
        </form>
      )}
    </section>
  )
}

export default AddJob
