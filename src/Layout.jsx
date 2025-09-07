import React from "react"
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"

const Layout = ({ children }) => {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="p-4 w-full">
        <SidebarTrigger className="h-10 w-10 [&>svg]:h-6 [&>svg]:w-6"/>
        {children}
      </main>
    </SidebarProvider>
  )
}

export default Layout
