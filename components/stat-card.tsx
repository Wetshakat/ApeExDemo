"use client"

interface StatCardProps {
  imageSrc: string
  label: string
  value: string
  change: string
  changeType: "positive" | "negative"
}

export default function StatCard({ imageSrc, label, value, change, changeType }: StatCardProps) {
  const changeColor = changeType === "positive" ? "text-green-600" : "text-red-600"

  return (
    <div className="bg-white rounded-lg border border-border p-4 flex flex-col gap-2">
      {/* Label */}
      <p className="text-sm font-medium text-muted-foreground">{label}</p>

      {/* Value + Image inline */}
      <div className="flex items-center justify-between">
        <span className="text-xl md:text-2xl font-bold">{value}</span>
        <img src={imageSrc} alt={label} className="w-6 h-6 object-contain" />
      </div>

      {/* Change from yesterday */}
      <p className={`text-xs ${changeColor}`}>{change} from yesterday</p>
    </div>
  )
}
