import * as React from "react"
import { useState, useEffect } from "react"
import {
  IconChartBar,
  IconInnerShadowTop,
  IconUsers,
} from "@tabler/icons-react"

import { NavMain } from "@/components/nav-main"
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { getCurrentUser } from "@/api"

const data = {
  navMain: [
    {
      title: "Dashboard",
      url: "/dashboard",
      icon: IconChartBar,
    },
    {
      title: "Groups",
      url: "/groups",
      icon: IconUsers,
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const [user, setUser] = useState({
    name: "Guest User (customer)",
    email: "guest@dbs.com",
    avatar: "",
  })

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem("auth_token")
      if (token) {
        try {
          const { user: authUser } = await getCurrentUser(token)
          setUser({
            name: `${authUser.full_name} (${authUser.role})`,
            email: authUser.email || "",
            avatar: "",
          })
        } catch (error) {
          console.error("Failed to fetch user:", error)
          // Keep mock profile if fetch fails
        }
      }
      // If no token, keep the mock profile (already set as default)
    }
    fetchUser()
  }, [])

  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:!p-1.5"
            >
              <a href="#">
                <IconInnerShadowTop className="!size-5" />
                <span className="text-base font-semibold">DBS TechTrek 2026</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={user} />
      </SidebarFooter>
    </Sidebar>
  )
}
