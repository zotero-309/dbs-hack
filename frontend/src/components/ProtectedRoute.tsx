import { Navigate } from "react-router-dom"
import type { ReactNode } from "react"

type ProtectedRouteProps = {
  children: ReactNode
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const token = typeof window !== "undefined" ? localStorage.getItem("auth_token") : null

  if (!token) {
    return <Navigate to="/login" replace />
  }

  return children
}
