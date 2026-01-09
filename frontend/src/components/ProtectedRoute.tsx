import type { ReactNode } from "react"

type ProtectedRouteProps = {
  children: ReactNode
}

/**
 * Currently allows all users to access protected routes
 * Login is optional - users can browse without authentication
 */
export function ProtectedRoute({ children }: ProtectedRouteProps) {
  return children
}
