import { useEffect, useState } from 'react'
import JobCard from '../components/JobCard.jsx'
import { deleteApplication, getApplications } from '../services/api.js'

const STATUSES = ['Applied', 'Interviewing', 'Offer', 'Rejected']

function Applications() {
  const [applications, setApplications] = useState([])
  const [status, setStatus] = useState('')
  const [company, setCompany] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    getApplications({ status, company })
      .then((data) => {
        if (!cancelled) setApplications(data)
      })
      .catch((requestError) => {
        if (!cancelled) setError(requestError.message)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [status, company])

  function updateCompany(event) {
    setLoading(true)
    setError('')
    setCompany(event.target.value)
  }

  function updateStatus(event) {
    setLoading(true)
    setError('')
    setStatus(event.target.value)
  }

  function clearFilters() {
    setCompany('')
    setStatus('')
    setLoading(true)
    setError('')
  }

  function editApplication(application) {
    window.location.hash = `/add?id=${encodeURIComponent(application._id)}`
  }

  async function removeApplication(id) {
    if (!window.confirm('Delete this application?')) return

    try {
      await deleteApplication(id)
      setApplications((current) => current.filter((application) => application._id !== id))
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  return (
    <section className="page applications-page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">Your job search</p>
          <h1>Applications</h1>
          <p className="page-subtitle">Manage and follow every opportunity in your pipeline.</p>
        </div>
        <a className="button-link" href="#/add">+ Add application</a>
      </div>
      <div className="application-filters">
        <label>
          <span>Search company</span>
          <input
            type="search"
            value={company}
            onChange={updateCompany}
            placeholder="Company name"
          />
        </label>
        <label>
          <span>Filter by status</span>
          <select value={status} onChange={updateStatus}>
            <option value="">All statuses</option>
            {STATUSES.map((value) => (
              <option key={value} value={value}>{value}</option>
            ))}
          </select>
        </label>
        {(company || status) && (
          <button className="button-secondary" type="button" onClick={clearFilters}>
            Clear filters
          </button>
        )}
      </div>
      {error && <p className="error-message" role="alert">Could not load applications: {error}</p>}
      {loading ? (
        <p className="empty-state" role="status" aria-busy="true">Loading applications...</p>
      ) : applications.length ? (
        <>
          <div className="application-list-heading">
            <h2>All applications</h2>
            <span>{applications.length} {applications.length === 1 ? 'result' : 'results'}</span>
          </div>
          <div className="job-list" aria-busy={loading}>
            {applications.map((application) => (
              <JobCard
                key={application._id}
                application={application}
                onEdit={editApplication}
                onDelete={removeApplication}
              />
            ))}
          </div>
        </>
      ) : (
        <div className="applications-empty empty-state">
          <span className="dashboard-empty__icon" aria-hidden="true">{error ? '!' : '⌕'}</span>
          <h2>{error ? 'Applications are unavailable' : company || status ? 'No matching applications' : 'Your pipeline is ready'}</h2>
          <p>{error
            ? 'We could not retrieve your applications. Please try again later.'
            : company || status
              ? 'Try adjusting your search or clearing the filters.'
              : 'Add your first job application to keep your search organized.'}</p>
          {!error && (company || status
            ? <button className="button-secondary" type="button" onClick={clearFilters}>Clear filters</button>
            : <a className="button-link" href="#/add">Add application</a>)}
        </div>
      )}
    </section>
  )
}

export default Applications
