const statusClasses = {
  Applied: 'status-badge--applied',
  Interviewing: 'status-badge--interviewing',
  Offer: 'status-badge--offer',
  Rejected: 'status-badge--rejected',
}

function StatusBadge({ status }) {
  const statusClass = statusClasses[status] || 'status-badge--unknown'

  return <span className={`status-badge ${statusClass}`}>{status || 'Unknown'}</span>
}

export default StatusBadge
