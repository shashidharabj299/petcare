import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'

import Login from './pages/Login'
import Register from './pages/Register'
import OwnerDashboard from './pages/OwnerDashboard'
import VetDashboard from './pages/VetDashboard'
import AdminDashboard from './pages/AdminDashboard'
import PetsPage from './pages/PetsPage'
import AppointmentsPage from './pages/AppointmentsPage'
import MedicalRecordsPage from './pages/MedicalRecordsPage'
import AdminAppointmentsPage from './pages/AdminAppointmentsPage'

function HomeRouter() {
  const { user } = useAuth()
  if (user?.role === 'VET') return <VetDashboard />
  if (user?.role === 'ADMIN') return <AdminDashboard />
  return <OwnerDashboard />
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path="/" element={<ProtectedRoute><HomeRouter /></ProtectedRoute>} />

      <Route path="/pets" element={
        <ProtectedRoute allow={['OWNER']}><PetsPage /></ProtectedRoute>
      } />
      <Route path="/appointments" element={
        <ProtectedRoute allow={['OWNER']}><AppointmentsPage /></ProtectedRoute>
      } />
      <Route path="/records" element={
        <ProtectedRoute allow={['OWNER']}><MedicalRecordsPage /></ProtectedRoute>
      } />

      <Route path="/vet/appointments" element={
        <ProtectedRoute allow={['VET']}><VetDashboard /></ProtectedRoute>
      } />

      <Route path="/admin/vets" element={
        <ProtectedRoute allow={['ADMIN']}><AdminDashboard /></ProtectedRoute>
      } />
      <Route path="/admin/appointments" element={
        <ProtectedRoute allow={['ADMIN']}><AdminAppointmentsPage /></ProtectedRoute>
      } />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}