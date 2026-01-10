import { useLocation } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { ModeToggle } from "@/components/mode-toggle"
import { ThemeSelector } from "@/components/theme-selector"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

/**
 * Route configuration for dynamic breadcrumbs
 * Maps route paths to display names
 */
const routeConfig: Record<string, { name: string; parent?: string }> = {
  "/dashboard": { name: "Dashboard" },
  "/lifecycle": { name: "Lifecycle", parent: "/dashboard" },
  "/analytics": { name: "Analytics", parent: "/dashboard" },
  "/projects": { name: "Projects", parent: "/dashboard" },
  "/team": { name: "Team", parent: "/dashboard" },
}

// Pages that don't have sidebar
const authPages = ["/login", "/signup"]

export function SiteHeader() {
  const location = useLocation()
  const currentPath = location.pathname
  const currentRoute = routeConfig[currentPath]
  const parentRoute = currentRoute?.parent ? routeConfig[currentRoute.parent] : null
  const isAuthPage = authPages.includes(currentPath)

  return (
    <header className="flex h-12 shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
      <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
        {/* Only show sidebar trigger on non-auth pages */}
        {!isAuthPage && (
          <>
            <SidebarTrigger className="-ml-1" />
            <Separator
              orientation="vertical"
              className="mx-2 data-[orientation=vertical]:h-4"
            />
            {/* Dynamic Breadcrumbs based on current route */}
            <Breadcrumb>
              <BreadcrumbList>
                {parentRoute && currentRoute?.parent && (
                  <>
                    <BreadcrumbItem className="hidden md:block">
                      <BreadcrumbLink href={currentRoute.parent}>
                        {parentRoute.name}
                      </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator className="hidden md:block" />
                  </>
                )}
                <BreadcrumbItem>
                  <BreadcrumbPage>{currentRoute?.name || "Page"}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </>
        )}
        {/* Show app name on auth pages */}
        {isAuthPage && (
          <span className="text-lg font-semibold">Expense Tracker</span>
        )}
        <div className="ml-auto flex items-center gap-2">
          <Button variant="ghost" asChild size="sm" className="hidden sm:flex">
            <a
              href="https://github.com/shadcn-ui/ui/tree/main/apps/v4/app/(examples)/dashboard"
              rel="noopener noreferrer"
              target="_blank"
              className="dark:text-foreground"
            >
              GitHub
            </a>
          </Button>
          <ThemeSelector />
          <ModeToggle />
        </div>
      </div>
    </header>
  )
}
