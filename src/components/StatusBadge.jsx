const STYLES = {
  PENDING: 'badge-pending',
  CONFIRMED: 'badge-confirmed',
  COMPLETED: 'badge-completed',
  CANCELLED: 'badge-cancelled',
}

export default function StatusBadge({ status }) {
  return <span className={`badge ${STYLES[status] || ''}`}>{status}</span>
}