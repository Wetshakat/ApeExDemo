"use client"
import { MapPin, ArrowLeft, Phone, MessageSquare, Star, Navigation } from "lucide-react"
import Link from "next/link"
import Sidebar from "@/components/sidebar"
import MapView from "@/components/map-view"

export default function TripDetail({ params }: { params: { id: string } }) {
  const trip = {
    id: params.id,
    driver: "Abide-rajta",
    destination: "Laxki",
    passenger: "Chrisandre Rogers-Okekie",
    status: "In Transit",
    distance: "12000 • 4.3",
    time: "38min",
    rating: 4.3,
    phone: "+234 804 852 0295",
    eta: "11:59 min",
    location: "Near Georgetown University",
    latitude: 9.0723,
    longitude: 7.4910,
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <main className="flex-1 overflow-auto">
        <div className="p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <Link href="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Dashboard</span>
            </Link>
            <h1 className="text-2xl font-bold">Live Trips Monitoring</h1>
            <div></div>
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Trip Details Sidebar */}
            <div className="lg:col-span-1 space-y-4">
              <div className="bg-card rounded-lg border border-border p-6">
                <h2 className="text-lg font-semibold mb-4">Trip Details</h2>

                <div className="space-y-4">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wide">Driver</p>
                    <p className="font-semibold text-sm mt-1">{trip.driver}</p>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wide">Passenger</p>
                    <p className="font-semibold text-sm mt-1">{trip.passenger}</p>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wide">Status</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="w-2 h-2 bg-success rounded-full"></span>
                      <p className="font-semibold text-sm">{trip.status}</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wide">ETA</p>
                    <p className="font-semibold text-sm mt-1">{trip.eta}</p>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wide">Rating</p>
                    <div className="flex items-center gap-1 mt-1">
                      <Star className="w-4 h-4 fill-primary text-primary" />
                      <p className="font-semibold text-sm">{trip.rating}</p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <button className="flex-1 bg-primary text-primary-foreground p-2 rounded-lg hover:opacity-90 flex items-center justify-center gap-2">
                    <Phone className="w-4 h-4" />
                    Call
                  </button>
                  <button className="flex-1 bg-secondary text-secondary-foreground p-2 rounded-lg hover:opacity-90 flex items-center justify-center gap-2">
                    <MessageSquare className="w-4 h-4" />
                    Message
                  </button>
                </div>
              </div>

              {/* Route Info */}
              <div className="bg-card rounded-lg border border-border p-6">
                <h3 className="font-semibold mb-4">Route Info</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground">Current Location</p>
                      <p className="text-sm font-medium">{trip.location}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Navigation className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground">Destination</p>
                      <p className="text-sm font-medium">{trip.destination}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="lg:col-span-3">
              <div className="bg-card rounded-lg border border-border overflow-hidden h-full min-h-96">
                <MapView trips={[trip]} />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
