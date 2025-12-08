"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

import Sidebar from "@/components/sidebar";
import TripCard from "@/components/trip-card";
import MapView from "@/components/map-view";

// Icons
import DashboardIcon from "@/public/Dashboard Icon.svg";
import SearchIcon from "@/public/Search Icon.svg";
import NotificationIcon from "@/public/Notification Container.png";

// Stat images (UPDATED)
import Frame1321316657_2 from "@/public/Frame1321316657 (2).svg";            // Total Trips Today
import VerifyIcon from "@/public/apexicon/verify.svg";                       // Total Active Trips
import Frame1321316657_1 from "@/public/Frame 1321316657 (1).svg";           // Revenue Today
import Frame1321316657_2B from "@/public/Frame 1321316657(2).svg";           // Average Trip Time

// ✅ FIXED STATCARD INLINE (Label left, Icon right)
function StatCard({ imageSrc, label, value, change, changeType }) {
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm">

      {/* LABEL LEFT + ICON RIGHT */}
      <div className="flex items-center justify-between mb-2">
        <p
          style={{
            color: "var(--Black-Black-8, #2A2A2A)",
            fontFamily: "var(--Typography-font-family-Lato, Lato)",
            fontSize: "16px",
            fontWeight: 400,
            lineHeight: "24px",
          }}
        >
          {label}
        </p>

        <div className="w-10 h-10 rounded-lg bg-[#FFF1F1] flex items-center justify-center">
          <Image src={imageSrc} alt={label} width={26} height={26} />
        </div>
      </div>

      {/* VALUE */}
      <p
        style={{
          color: "var(--Black-Black-8, #2A2A2A)",
          fontFamily: "var(--Typography-font-family-Urbanist, Urbanist)",
          fontSize: "38px",
          fontWeight: 600,
          lineHeight: "46px",
        }}
      >
        {value}
      </p>

      {/* CHANGE */}
      <p
        style={{
          color: changeType === "positive" ? "#16A34A" : "#DC2626",
          fontFamily: "var(--Typography-font-family-Lato, Lato)",
          fontSize: "14px",
          fontWeight: 500,
          marginTop: "6px",
        }}
      >
        {change}
      </p>
    </div>
  );
}

export default function Dashboard() {
  const [selectedTrip, setSelectedTrip] = useState(0);

  const trips = [
    {
      id: 1,
      driver: "Abide-rajta",
      destination: "Laxki",
      passenger: "Chrisandre Rogers-Okekie",
      status: "Accepted",
      distance: "12 km • 4.3",
      time: "38min",
      rating: 4.3,
      phone: "+234 804 852 0295",
      latitude: 9.0723,
      longitude: 7.491,
    },
    {
      id: 2,
      driver: "Abide-rajta",
      destination: "Laxki",
      passenger: "Jordan Hampton-Laval",
      status: "Accepted",
      distance: "10 km • 4.3",
      time: "28min",
      rating: 4.3,
      phone: "+234 804 852 0295",
      latitude: 9.081,
      longitude: 7.4925,
    },
    {
      id: 3,
      driver: "Abide-rajta",
      destination: "Laxki",
      passenger: "Chrisandre Rogers-Okekie",
      status: "Accepted",
      distance: "8 km • 4.3",
      time: "20min",
      rating: 4.3,
      phone: "+234 804 852 0295",
      latitude: 9.079,
      longitude: 7.4905,
    },
  ];

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />

      <main className="flex-1 overflow-auto p-4 md:p-6">
        {/* Header */}
        <div className="flex items-center bg-white px-3 py-2 rounded-md mb-3 gap-2">
          <div className="flex items-center gap-2 flex-shrink-0">
            <Image src={DashboardIcon} alt="Dashboard" width={24} height={24} />

            <h1
              className="whitespace-nowrap"
              style={{
                color: "var(--Black-Black-8, #2A2A2A)",
                fontFamily: "var(--Typography-font-family-Urbanist, Urbanist)",
                fontSize: "24px",
                fontWeight: 600,
                lineHeight: "31px",
              }}
            >
              Live Trips Monitoring
            </h1>
          </div>

          {/* Search */}
          <div className="flex items-center flex-1 max-w-[480px] ml-2 bg-gray-100 rounded-md px-2 py-1.5">
            <Image
              src={SearchIcon}
              alt="Search"
              width={16}
              height={16}
              className="mr-2 opacity-60"
            />
            <input
              type="search"
              placeholder="Share by driver name, email, phone, or vehicle plate number"
              className="w-full bg-transparent outline-none border-0 placeholder:opacity-80"
              style={{
                color: "var(--Black-Black-3, #ABABAB)",
                fontFamily: "var(--Typography-font-family-Lato, Lato)",
                fontSize: "14px",
                fontWeight: 400,
                lineHeight: "22px",
              }}
            />
          </div>

          {/* Right */}
          <div className="flex items-center gap-2 ml-1">
            <button className="flex items-center justify-center w-8 h-8 rounded-md hover:bg-gray-100">
              <Image src={NotificationIcon} alt="Notification" width={18} height={18} />
            </button>

            <div
              className="w-8 h-8 rounded-full bg-red-200 flex items-center justify-center"
              style={{
                fontFamily: "var(--Typography-font-family-Lato, Lato)",
                fontSize: "14px",
                fontWeight: 600,
              }}
            >
              CJ
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
          <StatCard 
            imageSrc={Frame1321316657_2} 
            label="Total Trips Today" 
            value="21,325" 
            change="+12.3%" 
            changeType="positive" 
          />
          <StatCard 
            imageSrc={VerifyIcon} 
            label="Total Active Trips" 
            value="1,201" 
            change="+5.1%" 
            changeType="positive" 
          />
          <StatCard 
            imageSrc={Frame1321316657_1} 
            label="Revenue Today" 
            value="$839,936.92" 
            change="+48%" 
            changeType="positive" 
          />
          <StatCard 
            imageSrc={Frame1321316657_2B} 
            label="Average Trip Time" 
            value="27 min" 
            change="-2.3%" 
            changeType="negative" 
          />
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          
          {/* Trips List */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-lg border border-border p-3">

              {/* HEADER */}
              <div className="flex items-center justify-between p-3 mb-2">
                <h2 className="text-base font-semibold flex items-center gap-2">
                  <span>Live Trips</span>
                  <span className="text-xs bg-red-400 text-white px-2 py-0.5 rounded">261</span>
                </h2>

                <button className="border px-3 py-1 rounded-lg text-xs flex items-center gap-2 hover:bg-gray-100">
                  <Image src="/apecicon/Vector.png" alt="filter" width={14} height={14} />
                  Filter
                </button>
              </div>

              {/* 🔍 Search Bar under Live Trips */}
              <div className="relative mb-3">
                <Image
                  src="/apecicon/search.png"
                  alt="search"
                  width={16}
                  height={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 opacity-60"
                />
                <input
                  type="text"
                  placeholder="Search by drivers name, ride ID, location…"
                  className="
                    w-full 
                    pl-10 
                    pr-3 
                    py-2 
                    text-sm 
                    rounded-lg 
                    border border-gray-200 
                    placeholder-gray-400
                    focus:outline-none
                  "
                />
              </div>

              {/* Trip Cards */}
              <div className="space-y-1 max-h-96 overflow-y-auto">
                {trips.map((trip, idx) => (
                  <TripCard
                    key={trip.id}
                    trip={trip}
                    isSelected={selectedTrip === idx}
                    onClick={() => setSelectedTrip(idx)}
                  />
                ))}
              </div>

            </div>
          </div>

          {/* Map + Passenger Panel */}
          <div className="lg:col-span-2 space-y-3">
            <div className="bg-card rounded-lg border border-border overflow-hidden h-96">
              <MapView trips={[trips[selectedTrip]]} />
            </div>

            <div className="bg-card rounded-lg border border-border p-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Passenger</p>
                  <p className="font-semibold">{trips[selectedTrip].passenger}</p>
                </div>

                <Link href={`/trip/${trips[selectedTrip].id}`}>
                  <button className="bg-primary text-primary-foreground px-3 py-1.5 rounded-lg text-sm font-medium hover:opacity-90 flex items-center gap-1.5">
                    View Details
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </Link>
              </div>
            </div>

          </div>

        </div>
      </main>
    </div>
  );
}
