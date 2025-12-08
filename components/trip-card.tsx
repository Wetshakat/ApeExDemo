import Image from "next/image";

export default function TripCard({ trip, isSelected, onClick }) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-[10px] shadow border mx-auto"
      style={{
        width: "324px",
        height: "304px",
        padding: "16px",
        gap: "16px",
        opacity: 1,
      }}
    >
      {/* Header */}
      <div className="flex items-center text-sm font-semibold gap-2 px-1">
        <span>Abule-egba</span>

        <Image src="/Trip Arrow Icon.png" alt="arrow" width={28} height={28} />

        <span className="whitespace-nowrap -ml-1">Lekki</span>

        <button className="ml-auto hover:opacity-80">
          <Image src="/More Button.png" alt="more" width={24} height={24} />
        </button>
      </div>

      {/* Car Progress Line */}
      <div className="relative w-full h-[40px] flex items-center">
        {/* Thin line */}
        <div className="absolute inset-0 flex items-center">
          <div className="w-full h-[2px] bg-gray-200 rounded-full" />
        </div>

        {/* Car sits above the line */}
        <Image
          src="/apecar.png"
          alt="car"
          width={55}
          height={55}
          className="relative z-10 -mt-2"
        />
      </div>

      {/* Lower Section */}
      <div className="text-xs space-y-4 pt-1">
        {/* Driver Block */}
        <div className="flex items-start gap-3">
          <Image
            src="/Driver Icon.svg"   // UPDATED
            alt="driver"
            width={40}
            height={40}
            className="rounded-full"
          />

          <div className="flex-1 space-y-1 font-['Lato']">
            <h3 className="font-medium text-[14px] leading-none text-red-600">
              Rashida Habibat Lawal
            </h3>

            <p className="text-gray-500 font-medium text-[12px] leading-none">
              DR001 • ⭐ {trip.rating}
            </p>

            <div className="mt-2 flex flex-wrap gap-2 text-gray-700 font-medium text-[12px] leading-none">
              <span className="bg-red-100 text-red-600 px-2 py-[3px] rounded">
                En-route to Pickup
              </span>
              <span>4.6 Km</span>
              <span>30min</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-3 gap-3">
          <button className="border rounded-sm py-1 px-2 text-[10px] flex items-center justify-center gap-1 hover:bg-gray-100">
            <Image
              src="/eva_message-circle-fill.png"
              alt="message"
              width={14}
              height={14}
            />
            Message
          </button>

          <button className="border rounded-sm py-1 px-2 text-[10px] flex items-center justify-center gap-1 hover:bg-gray-100">
            <Image src="/Vector (1).png" alt="call" width={14} height={14} />
            Call Driver
          </button>

          <button className="border rounded-sm py-1 px-2 text-[10px] flex items-center justify-center gap-1 bg-blue-500 text-white hover:bg-blue-600">
            <Image
              src="/bxs_navigation.png"
              alt="view map"
              width={14}
              height={14}
            />
            View Map
          </button>
        </div>

        {/* Passenger Info Container */}
        <div
          className="bg-gray-200 rounded-[4px] flex flex-col justify-between"
          style={{
            width: "292px",
            height: "72px",
            padding: "8px",
            gap: "8px",
            opacity: 1,
          }}
        >
          {/* Passenger Row */}
          <div className="flex justify-between items-center">
            <p className="font-medium text-[12px] leading-[12px] font-['Lato']">
              Passenger:
            </p>

            <p
              className="text-gray-700 font-['Lato'] font-medium text-[12px] leading-[12px] whitespace-nowrap overflow-hidden text-ellipsis"
              style={{
                width: "126px",
                height: "16px",
              }}
            >
              {trip.passenger}
            </p>
          </div>

          {/* Contact Row */}
          <div className="flex justify-between items-center">
            <p className="font-medium text-[12px] leading-[12px] font-['Lato']">
              Contact:
            </p>

            <p className="text-gray-700 font-['Lato'] font-medium text-[12px] leading-[12px] whitespace-nowrap overflow-hidden text-ellipsis">
              {trip.phone}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
