import { BrowserRouter, useLocation } from 'react-router-dom'
import { ThemeProvider } from "@/components/theme-provider"
import { ActiveThemeProvider } from "@/components/active-theme"
import { AppRoutes } from "@/routes/routes"
import { Toaster } from "@/components/ui/sonner"
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { SiteHeader } from "@/components/site-header"

/**
 * Layout wrapper that conditionally shows sidebar based on route
 * - Auth pages (login/signup): Only shows SiteHeader
 * - Protected pages: Shows full sidebar layout
 */
function AppLayout() {
  const location = useLocation()
  const isAuthPage = location.pathname === '/login' || location.pathname === '/signup'

  // Auth pages - minimal layout with just header
  if (isAuthPage) {
    return (
      <div className="min-h-screen">
        <SiteHeader />
        <AppRoutes />
      </div>
    )
  }

  // Protected pages - full sidebar layout
  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
    >
      <AppSidebar variant="inset" />
      <SidebarInset>
        <SiteHeader />
        <AppRoutes />
      </SidebarInset>
    </SidebarProvider>
  )
}

function App({ initialTheme }: { initialTheme?: string | null }) {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <ActiveThemeProvider initialTheme={initialTheme || undefined}>
        <BrowserRouter>
          <AppLayout />
          <Toaster richColors closeButton />
        </BrowserRouter>
      </ActiveThemeProvider>
    </ThemeProvider>
  )
}

export default App
