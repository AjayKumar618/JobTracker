import { useEffect, useState } from 'react'
import JobCard from '../components/JobCard.jsx'
import { getApplications, getStats } from '../services/api.js'

const STATUSES = ['Applied', 'Interviewing', 'Offer', 'Rejected']

function Dashboard() {
  const [stats, setStats] = useState([])
  const [recentApplications, setRecentApplications] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    Promise.all([getStats(), getApplications()])
      .then(([statsData, applications]) => {
        if (cancelled) return
        setStats(statsData)
        const sortedApplications = [...applications].sort((a, b) => {
          const dateA = a.dateApplied ? new Date(a.dateApplied).getTime() : 0
          const dateB = b.dateApplied ? new Date(b.dateApplied).getTime() : 0
          return dateB - dateA
        })
        setRecentApplications(sortedApplications.slice(0, 5))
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
  }, [])

  const counts = Object.fromEntries(stats.map(({ status, count }) => [status, count]))
  const total = Object.values(counts).reduce((sum, count) => sum + count, 0)

  return (
    <section className="page dashboard-page">
      <div className="page-heading">
        <div className="page-heading__copy">
          <p className="eyebrow">Overview</p>
          <h1>Your job search, at a glance</h1>
          <p className="page-subtitle">Keep track of every opportunity and stay focused on what comes next.</p>
        </div>
        <a className="button-link" href="#/add">+ Add application</a>
      </div>

      {error && <p className="error-message" role="alert">Could not load your dashboard: {error}</p>}

      <div className="stats-grid" aria-busy={loading}>
        <article className="stat-card stat-card--total">
          <span className="stat-card__icon" aria-hidden="true">◎</span>
          <p>Total applications</p>
          <strong>{loading ? '—' : total}</strong>
          <span className="stat-card__detail">Opportunities in your tracker</span>
        </article>
        {STATUSES.map((status) => (
          <article className="stat-card" key={status}>
            <span className="stat-card__icon" aria-hidden="true">
              {status === 'Applied' ? '↗' : status === 'Interviewing' ? '◷' : status === 'Offer' ? '✦' : '–'}
            </span>
            <p>{status}</p>
            <strong>{loading ? '—' : counts[status] || 0}</strong>
            <span className="stat-card__detail">
              {status === 'Interviewing' ? 'In progress' : status === 'Offer' ? 'Great news' : 'Applications'}
            </span>
          </article>
        ))}
      </div>

      <section className="dashboard-recent" aria-labelledby="recent-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Stay up to date</p>
            <h2 id="recent-heading">Recent applications</h2>
          </div>
          <a className="text-link" href="#/applications">View all applications <span aria-hidden="true">→</span></a>
        </div>

        {loading ? (
          <div className="dashboard-loading" role="status">Loading your latest applications...</div>
        ) : recentApplications.length ? (
          <div className="job-list">
            {recentApplications.map((application) => (
              <JobCard key={application._id} application={application} />
            ))}
          </div>
        ) : (
          <div className="dashboard-empty">
            <span className="dashboard-empty__icon" aria-hidden="true">✦</span>
            <h3>{error ? 'Your applications are unavailable' : 'Your next opportunity starts here'}</h3>
            <p>{error ? 'We could not retrieve your recent applications. Please try again later.' : 'Add a job application to start building your personal pipeline.'}</p>
            {!error && <a className="button-link" href="#/add">Add your first application</a>}
          </div>
        )}
      </section>
    </section>
  )
}

export default Dashboard
