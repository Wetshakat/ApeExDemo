"use client";

import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

interface Trip {
  id: number;
  driver: string;
  destination: string;
  passenger: string;
  status: string;
  distance: string;
  time: string;
  rating: number;
  phone: string;
  latitude: number;
  longitude: number;
}

interface MapViewProps {
  trips: Trip[];
}

// Fix default Leaflet marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

export default function MapView({ trips }: MapViewProps) {
  const center = trips.length
    ? [trips[0].latitude, trips[0].longitude]
    : [9.0723, 7.4910]; // fallback center

  return (
    <MapContainer center={center} zoom={12} scrollWheelZoom={false} className="h-full w-full">
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
      />
      {trips.map((trip) => (
        <Marker key={trip.id} position={[trip.latitude, trip.longitude]}>
          <Popup>
            <b>{trip.driver}</b>
            <br />
            {trip.passenger} → {trip.destination}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
