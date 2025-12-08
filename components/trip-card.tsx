import Image from "next/image";

export default function TripCard({ trip, isSelected, onClick }) {
  return (
    <div
      className={`w-full max-w-md mx-auto bg-white rounded-2xl shadow p-4 py-5 space-y-4 border ${
        isSelected ? "" : ""
      }`}
      onClick={onClick}
    >
      {/* Header */}
     <div
  className="
    flex 
    items-center 
    text-sm 
    font-semibold 
    gap-2 
    px-1
  "
  style={{
    width: "252px",
    height: "24px",
    opacity: 1,
  }}
>
  <div className="flex items-center gap-2">
    <span>Abule-egba</span>
  </div>

  <div className="flex items-center gap-0">
    <Image src="/Trip Arrow Icon.png" alt="arrow" width={28} height={28} />
  </div>

  <span className="whitespace-nowrap -ml-1">Lekki</span>

  <button className="hover:opacity-80 px-8">
    <Image src="/More Button.png" alt="more" width={24} height={24} />
  </button>
</div>


      {/* Car Progress */}
      <div className="relative w-full h-10 flex items-center">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full h-1 bg-gray-200 rounded-full" />
        </div>
        <Image
          src="/apecar.png"
          alt="car"
          width={50}
          height={50}
          className="relative z-10"
        />
      </div>

      {/* Lower Section */}
      <div className="text-xs space-y-4">
        {/* Driver Section */}
        <div className="flex items-start gap-3">
          <Image
            src="/apeDriverIcon.png"
            alt="driver"
            width={40}
            height={40}
            className="rounded-full"
          />

          <div className="flex-1 space-y-1">
            <h3 className="font-semibold text-red-600">{trip.driver}</h3>
            <p className="text-gray-500">DR001 • ⭐ {trip.rating}</p>

            <div className="mt-2 flex flex-wrap gap-2 text-gray-700">
              <span className="bg-red-100 text-red-600 px-2 py-1 rounded whitespace-nowrap">
                {trip.status}
              </span>
              <span className="whitespace-nowrap">{trip.distance}</span>
              <span className="whitespace-nowrap">{trip.time}</span>
            </div>
          </div>
        </div>

        {/* Buttons with icons */}
        <div className="grid grid-cols-3 gap-3 mt-1">
          <button className="border rounded-lg py-1 px-2 text-[10px] flex items-center justify-center gap-1 hover:bg-gray-100 whitespace-nowrap">
            <Image src="/eva_message-circle-fill.png" alt="message" width={14} height={14} />
            Message
          </button>

          <button className="border rounded-lg py-1 px-2 text-[10px] flex items-center justify-center gap-1 hover:bg-gray-100 whitespace-nowrap">
            <Image src="/Vector (1).png" alt="call" width={14} height={14} />
            Call Driver
          </button>

          <button className="border rounded-lg py-1 px-2 text-[10px] flex items-center justify-center gap-1 hover:bg-blue-200 border-blue-500 text-blue-500 whitespace-nowrap">
            <Image src="/bxs_navigation.png" alt="view map" width={14} height={14} />
            View Map
          </button>
        </div>

        {/* Passenger Section */}
        <div className="space-y-2 pt-1">
          <div className="flex justify-between">
            <p className="font-medium">Passenger:</p>
            <p className="text-gray-700">{trip.passenger}</p>
          </div>

          <div className="flex justify-between">
            <p className="font-medium">Contact:</p>
            <p className="text-gray-700">{trip.phone}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
