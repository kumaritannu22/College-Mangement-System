import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext.jsx'
import LoginPage from './components/Login/LoginPage'
import StudentDashboard from './components/Dashboard/StudentDashboard'
import TeacherDashboard from './components/Dashboard/TeacherDashboard'
import DataManagement from './components/Admin/DataManagement'

function RequireAuth({ children, role }) {
  const { user } = useAuth()

  if (!user) return <Navigate to="/login" replace />
  if (role && user.role !== role) return <Navigate to="/login" replace />

  return children
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/student-dashboard"
          element={
            <RequireAuth role="student">
              <StudentDashboard />
            </RequireAuth>
          }
        />
        <Route
          path="/teacher-dashboard"
          element={
            <RequireAuth role="teacher">
              <TeacherDashboard />
            </RequireAuth>
          }
        />
        <Route
          path="/admin/data-management"
          element={
            <RequireAuth role="admin">
              <DataManagement />
            </RequireAuth>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App