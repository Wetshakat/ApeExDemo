import { Users, LogOut } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

import ApeMenuItem from "@/public/ApeMenuItem.png"      // Logo
import LiveTripsIcon from "@/public/Vector.png"         // Live Trips icon

export default function Sidebar() {
  return (
    <aside className="w-60 bg-gradient-to-b from-red-700 to-red-900 text-primary-foreground border-r border-border flex flex-col">

      {/* Logo */}
      <div className="p-3 flex items-center justify-center">
        <Image 
          src={ApeMenuItem} 
          alt="Ape Menu Item" 
          width={180} 
          height={80} 
          className="rounded-md"
        />
      </div>

      {/* Overview Section */}
      <div className="px-4 py-2 border-b border-primary-foreground/20">
        <Link href="/" className="text-sm text-gray-200">
          Overview
        </Link>
      </div>

      {/* Overview Items */}
      <div className="px-2">
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors">
          <Image src={LiveTripsIcon} alt="Live Trips Icon" width={18} height={18} />
          <span className="text-sm font-medium">Live Trips</span>
        </div>
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-primary-foreground/10 transition-colors">
          <Image src="/trip.png" alt="Alerts & Notification Icon" width={18} height={18} />
          <span className="text-sm font-medium">Alerts & Notification</span>
        </div>
        <p className="text-xs text-gray-200 px-3 mt-1">Application & Request</p>
      </div>

      {/* Application & Request Section */}
      <div className="px-2">
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-primary-foreground/10 transition-colors">
          <Image src="/apexicon/Group.png" alt="Driver Application Icon" width={18} height={18} />
          <span className="text-sm font-medium">Driver Application</span>
        </div>
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-primary-foreground/10 transition-colors">
          <Image src="/apexicon/Vector.png" alt="Curfew & Pass Icon" width={18} height={18} />
          <span className="text-sm font-medium">Curfew & Pass Request</span>
        </div>
      </div>

      {/* User Management Section */}
      <p className="text-xs text-gray-200 px-3 mt-2">User Management</p>
      <div className="px-2">
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-primary-foreground/10 transition-colors">
          <Image src="/apexicon/request.png" alt="User & Driver Icon" width={18} height={18} />
          <span className="text-sm font-medium">User & Driver</span>
        </div>
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-primary-foreground/10 transition-colors">
          <Image src="/apexicon/report.png" alt="Discount Resolution Icon" width={18} height={18} />
          <span className="text-sm font-medium">Dispute Resolution</span>
        </div>
      </div>

      {/* Logout */}
      <Link href="#" className="mt-auto flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-primary-foreground/10 transition-colors">
        <LogOut className="w-4 h-4" />
        <span className="text-sm font-medium">Logout</span>
      </Link>

    </aside>
  )
}
