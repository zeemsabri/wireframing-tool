import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './components/auth/AuthProvider'
import ProtectedRoute from './components/auth/ProtectedRoute'
import LoginPage from './pages/LoginPage'
import DashboardPage from './pages/DashboardPage'
import ProjectDetailPage from './pages/ProjectDetailPage'
import EditorPage from './pages/EditorPage'
import LatestWireframeTest from './components/LatestWireframeTest'

function App() {
  const { user } = useAuth()

  return (
    <Routes>
      {/* Public routes */}
      <Route
        path="/login"
        element={user ? <Navigate to="/wireframe" /> : <LoginPage />}
      />

      {/* Protected routes */}
      <Route
        path="/wireframe"
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/project/:projectId"
        element={
          <ProtectedRoute>
            <ProjectDetailPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/project/:projectId/:wireframeId"
        element={
          <ProtectedRoute>
            <EditorPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/project/:projectId/latest-wireframe"
        element={
          <ProtectedRoute>
            <LatestWireframeTest />
          </ProtectedRoute>
        }
      />

      {/* Fallback route */}
      <Route path="*" element={<Navigate to="/wireframe" />} />
    </Routes>
  )
}

export default App
