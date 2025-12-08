"use client";

import { useState } from "react";
import Image from "next/image";

import Sidebar from "@/components/sidebar";
import TripCard from "@/components/trip-card";
import MapView from "@/components/map-view";

import DashboardIcon from "@/public/Dashboard Icon.svg";
import SearchIcon from "@/public/Search Icon.svg";
import NotificationIcon from "@/public/Notification Container.png";

import Frame1321316657_2 from "@/public/Frame1321316657 (2).svg";
import VerifyIcon from "@/public/apexicon/verify.svg";
import Frame1321316657_1 from "@/public/Frame 1321316657 (1).svg";
import Frame1321316657_2B from "@/public/Frame 1321316657(2).svg";

function StatCard({ imageSrc, label, value, change, changeType }) {
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm">
      <div className="flex items-center justify-between mb-2">
        <p className="text-[16px] font-normal text-[#2A2A2A]">{label}</p>
        <div className="w-10 h-10 rounded-lg bg-[#FFF1F1] flex items-center justify-center">
          <Image src={imageSrc} alt={label} width={26} height={26} />
        </div>
      </div>
      <p className="text-[38px] font-semibold text-[#2A2A2A]">{value}</p>
      <p className={`mt-1 text-[14px] font-medium ${changeType === "positive" ? "text-green-600" : "text-red-600"}`}>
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
      latitude: 6.5244,
      longitude: 3.3792,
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
      latitude: 6.5344,
      longitude: 3.3892,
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
      latitude: 6.5144,
      longitude: 3.3692,
    },
  ];

  return (
    <div className="flex h-screen py-2 bg-gray-100">
      <Sidebar />

      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center bg-white px-3 py-2 rounded-md mb-3 gap-2">
          <div className="flex items-center gap-2 flex-shrink-0">
            <Image src={DashboardIcon} alt="Dashboard" width={24} height={24} />
            <h1 className="text-[24px] font-semibold text-[#2A2A2A]">
              Live Trips Monitoring
            </h1>
          </div>

          {/* Search */}
          <div className="flex items-center flex-1 max-w-[480px] ml-2 bg-gray-100 rounded-md px-2 py-1.5">
            <Image src={SearchIcon} alt="Search" width={16} height={16} className="mr-2 opacity-60" />
            <input
              type="search"
              placeholder="Search by driver name, email, phone, or vehicle plate number"
              className="w-full bg-transparent outline-none border-0 placeholder:opacity-80"
            />
          </div>

          {/* Right */}
          <div className="flex items-center gap-2 ml-1">
            <button className="flex items-center justify-center w-8 h-8 rounded-md hover:bg-gray-100">
              <Image src={NotificationIcon} alt="Notification" width={25} height={25} />
            </button>

            <div className="w-8 h-8 rounded-full bg-red-200 flex items-center justify-center font-semibold text-[14px]">
              CJ
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 mb-4 px-2">
          <StatCard imageSrc={Frame1321316657_2} label="Total Trips Today" value="21,325" change="+12.3%" changeType="positive" />
          <StatCard imageSrc={VerifyIcon} label="Total Active Trips" value="1,201" change="+5.1%" changeType="positive" />
          <StatCard imageSrc={Frame1321316657_1} label="Revenue Today" value="$839,936.92" change="+48%" changeType="positive" />
          <StatCard imageSrc={Frame1321316657_2B} label="Average Trip Time" value="27 min" change="-2.3%" changeType="negative" />
        </div>

        <div className="relative flex-1 overflow-visible">
          <div className="absolute inset-0 z-0 pointer-events-none">
            <MapView trips={[trips[selectedTrip]]} />
          </div>

          <div className="absolute top-4 left-4 w-100 max-h-[100%] rounded-xl overflow-y-auto bg-white  shadow-lg z-50 p-3">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-semibold flex items-center gap-2">
                <span>Live Trips</span>
                <span className="text-xs bg-red-50 text-red-500 px-2 py-0.5 rounded">22.1k</span>
              </h2>
              <button className="border px-3 py-1 rounded-sm text-xs flex items-center gap-2 hover:bg-gray-100">
                <Image src="/apecicon/Vector.png" alt="filter" width={14} height={14} />
                Filter
              </button>
            </div>

            {/* Search bar */}
            <div className="relative mb-3">
              <Image
                src={SearchIcon}
                alt="Search"
                width={16}
                height={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 opacity-60"
              />
              <input
                type="text"
                placeholder="Search by drivers name, ride ID, location…"
                className="w-full pl-10 pr-3 py-2 text-sm rounded-lg border border-gray-200 placeholder-gray-400 focus:outline-none"
              />
            </div>

            {/* Trips */}
            <div className="space-y-1">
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
      </main>
    </div>
  );
}
