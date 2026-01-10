import { Navigate, Route, Routes } from 'react-router-dom'
import { DashboardPage } from "@/pages/DashboardPage"
import { LoginPage } from "@/pages/LoginPage"
import { SignupPage } from "@/pages/SignupPage"
import { AnalyticsPage } from "@/pages/AnalyticsPage"
import { ProjectsPage } from "@/pages/ProjectsPage"
import { TeamPage } from "@/pages/TeamPage"
import { ProtectedRoute } from "@/components/ProtectedRoute"
import { ExpensePage } from '@/pages/ExpensePage'
import { UpdateExpensePage } from '@/pages/UpdateExpensePage'
import { CreateExpensePage } from '@/pages/CreateExpensePage'
import { CreateGroupPage } from '@/pages/CreateGroupPage'
import { UpdateGroupPage } from '@/pages/UpdateGroupPage'

/**
 * App Routes Configuration
 * Defines all application routes with proper protection
 */
export function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />

      {/* Protected Routes */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/groups/create"
        element={
          <ProtectedRoute>
            <CreateGroupPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/groups/update"
        element={
          <ProtectedRoute>
            <UpdateGroupPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/expenses"
        element={
          <ProtectedRoute>
            <ExpensePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/expenses/create"
        element={
          <ProtectedRoute>
            <CreateExpensePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/expenses/update"
        element={
          <ProtectedRoute>
            <UpdateExpensePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/analytics"
        element={
          <ProtectedRoute>
            <AnalyticsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/projects"
        element={
          <ProtectedRoute>
            <ProjectsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/team"
        element={
          <ProtectedRoute>
            <TeamPage />
          </ProtectedRoute>
        }
      />

      {/* Catch-all - Redirect to Dashboard */}
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}
