import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import MainLayout from './components/layout/MainLayout'
import LoginPage from './pages/auth/LoginPage'
import SignUpPage from './pages/auth/SignUpPage'
import DashboardPage from './pages/dashboard/DashboardPage'
import KanbanBoardPage from './pages/maintenance/KanbanBoardPage'
import CalendarPage from './pages/maintenance/CalendarPage'
import EquipmentListPage from './pages/equipment/EquipmentListPage'
import EquipmentDetailPage from './pages/equipment/EquipmentDetailPage'
import AddEquipmentPage from './pages/equipment/AddEquipmentPage'
import RequestFormPage from './pages/maintenance/RequestFormPage'
import TeamListPage from './pages/teams/TeamListPage'
import TeamDetailPage from './pages/teams/TeamDetailPage'
import AddTeamPage from './pages/teams/AddTeamPage'
import ReportsPage from './pages/reports/ReportsPage'
import ProfilePage from './pages/profile/ProfilePage'

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth()

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
      </div>
    )
  }

  return isAuthenticated ? children : <Navigate to="/login" replace />
}

// Public Route Component (redirects to dashboard if already authenticated)
const PublicRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth()

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
      </div>
    )
  }

  return !isAuthenticated ? children : <Navigate to="/dashboard" replace />
}

// Role Protected Route Component
const RoleProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { user, isAuthenticated, loading } = useAuth()

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  if (allowedRoles.length > 0 && (!user || !allowedRoles.includes(user.role))) {
    return <Navigate to="/dashboard" replace />
  }

  return children
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route
          path="/login"
          element={
            <PublicRoute>
              <LoginPage />
            </PublicRoute>
          }
        />
        <Route
          path="/signup"
          element={
            <PublicRoute>
              <SignUpPage />
            </PublicRoute>
          }
        />

        {/* Protected Routes */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="maintenance/kanban" element={<KanbanBoardPage />} />
          <Route path="maintenance/calendar" element={<CalendarPage />} />
          <Route path="maintenance/request/new" element={<RequestFormPage />} />
          <Route path="maintenance/request/:id/edit" element={<RequestFormPage />} />
          <Route path="equipment" element={<EquipmentListPage />} />
          <Route
            path="equipment/new"
            element={
              <RoleProtectedRoute allowedRoles={['admin', 'manager']}>
                <AddEquipmentPage />
              </RoleProtectedRoute>
            }
          />
          <Route path="equipment/:id" element={<EquipmentDetailPage />} />
          <Route path="teams" element={<TeamListPage />} />
          <Route
            path="teams/new"
            element={
              <RoleProtectedRoute allowedRoles={['admin', 'manager']}>
                <AddTeamPage />
              </RoleProtectedRoute>
            }
          />
          <Route path="teams/:id" element={<TeamDetailPage />} />
          <Route path="reports" element={<ReportsPage />} />
        </Route>

        {/* Catch all - redirect to dashboard */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App

