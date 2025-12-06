"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import Sidebar from "@/components/sidebar";
import StatCard from "@/components/stat-card";
import TripCard from "@/components/trip-card";
import { Input } from "@/components/ui/input";
import MapView from "@/components/map-view";

import DashboardIcon from "@/public/Dashboard Icon.png";
import NotificationIcon from "@/public/Notification Container.png";

// Custom images for stat cards
import TotalTripsImg from "@/public/Frame 1321316657.png";
import TotalActiveTripsImg from "@/public/Frame 1321316657 (1).png";
import RevenueTodayImg from "@/public/Frame 1321316657 (2).png";
import AverageTripTimeImg from "@/public/Frame 1321316657 (4).png";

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
      longitude: 7.4910,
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
      latitude: 9.0810,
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
      latitude: 9.0790,
      longitude: 7.4905,
    },
  ];

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />

      <main className="flex-1 overflow-auto p-4 md:p-6">
        {/* Header */}
        <div className="flex items-center justify-between bg-white p-2 rounded mb-4">
          <div className="flex items-center gap-2 flex-shrink-0">
            <Image src={DashboardIcon} alt="Dashboard Icon" width={40} height={40} />
            <h1 className="text-lg md:text-xl font-semibold whitespace-nowrap">Live Trips Monitoring</h1>
          </div>

          <div className="flex items-center gap-2 w-full max-w-2xl ml-4">
            <Input type="search" placeholder="Search..." className="w-full" />
            <button className="flex items-center justify-center p-1">
              <Image src={NotificationIcon} alt="Notification" width={40} height={40} />
            </button>
            <div className="w-8 h-8 rounded-full bg-red-300 flex items-center justify-center text-sm font-semibold">
              
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
          <StatCard imageSrc={TotalTripsImg.src} label="Total Trips Today" value="21,325" change="+12.3%" changeType="positive" />
          <StatCard imageSrc={TotalActiveTripsImg.src} label="Total Active Trips" value="1,201" change="+5.1%" changeType="positive" />
          <StatCard imageSrc={RevenueTodayImg.src} label="Revenue Today" value="$839,936.92" change="+48%" changeType="positive" />
          <StatCard imageSrc={AverageTripTimeImg.src} label="Average Trip Time" value="27 min" change="-2.3%" changeType="negative" />
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Trips List */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-lg border border-border p-3">
              <div className="flex items-center justify-between p-3 mb-2">
  <h2 className="text-base font-semibold flex items-center gap-2">
    <span>Live Trips</span>
    <span className="text-xs bg-red-400 text-white px-2 py-0.5 rounded">261</span>
  </h2>

  <button className="border px-3 py-1 rounded-lg text-xs flex items-center gap-2 hover:bg-gray-100">
    <Image
      src="/apecicon/Vector.png"
      alt="filter"
      width={14}
      height={14}
    />
    Filter
  </button>
</div>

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

          {/* Map & Trip Details */}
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
