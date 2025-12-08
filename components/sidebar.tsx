import { LogOut, Settings } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

import ApeMenuItem from "@/public/ApeMenuItem.png"     
import LiveTripsIcon from "@/public/Vector.png"        

export default function Sidebar() {
  return (
    <aside
      className="w-[260px] rounded-2xl bg-gradient-to-b from-red-800 to-red-900 flex flex-col"
      style={{
        fontFamily: "var(--Typography-font-family-Lato, Lato)",
        fontSize: "14px",
        lineHeight: "22px",
        fontWeight: 400,
        color: "var(--Red-red-200, #F48A90)"
      }}
    >
      {/* Logo */}
      <div className="px-4 pt-4 pb-2 flex justify-center">
        <Image 
          src={ApeMenuItem} 
          alt="Ape Menu Item" 
          width={150} 
          height={50} 
        />
      </div>

      {/* Overview */}
      <p className="px-5 opacity-90">
        Overview
      </p>

      {/* Menu */}
      <div className="mt-1 px-3 space-y-[4px]">
        {/* Active */}
        <div className="flex items-center justify-between px-3 py-[6px] rounded-md bg-white/10">
          <div className="flex items-center gap-2">
            <Image src={LiveTripsIcon} alt="Live Trips" width={16} height={16} />
            <span>Live Trips</span>
          </div>
          <span>&gt;</span>
        </div>

        {/* Normal */}
        <div className="flex items-center gap-2 px-3 py-[6px] rounded-md hover:bg-white/5">
          <Image src="/trip.png" alt="Alerts" width={16} height={16} />
          <span>Alerts & Notifications</span>
        </div>
      </div>

      {/* Section */}
      <p className="mt-3 px-5 opacity-90">
        Applications & Requests
      </p>

      <div className="px-3 mt-1 space-y-[4px]">
        <div className="flex items-center gap-2 px-3 py-[6px] rounded-md hover:bg-white/5">
          <Image src="/apexicon/Group.png" alt="Driver Application" width={16} height={16} />
          <span>Driver Applications</span>
        </div>

        <div className="flex items-center gap-2 px-3 py-[6px] rounded-md hover:bg-white/5">
          <Image src="/apexicon/Vector.png" alt="Curfew" width={16} height={16} />
          <span>Curfew Pass Requests</span>
        </div>
      </div>

      {/* User Section */}
      <p className="mt-3 px-5 opacity-90">
        User Management
      </p>

      <div className="px-3 mt-1 space-y-[4px] flex-1">
        <div className="flex items-center gap-2 px-3 py-[6px] rounded-md hover:bg-white/5">
          <Image src="/apexicon/request.png" alt="Users" width={16} height={16} />
          <span>Users & Drivers</span>
        </div>

        <div className="flex items-center gap-2 px-3 py-[6px] rounded-md hover:bg-white/5">
          <Image src="/apexicon/report.png" alt="Disputes" width={16} height={16} />
          <span>Dispute Resolution</span>
        </div>
      </div>

       <div className="border-t border-white/20 my-2 mx-3"></div>

      {/* Settings */}
      <Link href="/settings" className="flex items-center gap-2 px-5 py-[6px] hover:bg-white/5">
        <Settings className="w-4 h-4" />
        <span>Settings</span>
      </Link>

      {/* Logout */}
      <Link href="#" className="flex items-center gap-2 px-5 py-[6px] mb-3 hover:bg-white/5">
        <LogOut className="w-4 h-4" />
        <span>Logout</span>
      </Link>
    </aside>
  )
}
