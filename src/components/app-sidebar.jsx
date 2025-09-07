import React from "react"
import { Sidebar } from "@/components/ui/sidebar"
import { Cloud, Bitcoin } from "lucide-react"
import { Link } from "react-router-dom"

export function AppSidebar() {
  return (
    <Sidebar>
      <div className="flex flex-col gap-4 p-4">
        <Link to="/" className="flex items-center gap-2">
          Home
        </Link>
        <Link to="/weather" className="flex items-center gap-2">
          <Cloud size={18} /> Weather
        </Link>
        <Link to="/crypto" className="flex items-center gap-2">
          <Bitcoin size={18} /> Crypto
        </Link>
      </div>
    </Sidebar>
  )
}
