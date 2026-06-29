import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function ProtectedRoute({ children, allow }) {
  const { user, loading, token } = useAuth()

  if (loading) return <div className="page"><p className="loading-line">Loading…</p></div>

  if (!token || !user) return <Navigate to="/login" replace />

  if (allow && !allow.includes(user.role)) {
    return <Navigate to="/" replace />
  }

  return children
}