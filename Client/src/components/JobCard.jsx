import StatusBadge from './StatusBadge.jsx'

function JobCard({ application, onEdit, onDelete }) {
  const { _id, company, role, status, dateApplied, notes } = application
  const companyInitials = (company || '?')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase()
  const appliedDate = dateApplied ? new Date(dateApplied) : null
  const formattedDate =
    appliedDate && !Number.isNaN(appliedDate.getTime())
      ? appliedDate.toLocaleDateString()
      : null

  return (
    <article className="job-card">
      <div className="job-card__company-mark" aria-hidden="true">{companyInitials}</div>
      <div className="job-card__details">
        <div className="job-card__heading">
          <div>
            <h2>{role}</h2>
            <p>{company}</p>
          </div>
          <StatusBadge status={status} />
        </div>
        {formattedDate && (
          <p className="job-card__date">
            Applied <time dateTime={appliedDate.toISOString()}>{formattedDate}</time>
          </p>
        )}
        {notes && <p className="job-card__notes">{notes}</p>}
      </div>
      {(onEdit || onDelete) && (
        <div className="job-card__actions" aria-label={`Actions for ${role} at ${company}`}>
          {onEdit && (
            <button className="button-secondary" type="button" onClick={() => onEdit(application)}>
              Edit
            </button>
          )}
          {onDelete && (
            <button className="button-danger" type="button" onClick={() => onDelete(_id)}>
              Delete
            </button>
          )}
        </div>
      )}
    </article>
  )
}

export default JobCard
