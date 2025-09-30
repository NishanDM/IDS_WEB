// src/data/AirPodsPage.tsx
import { useState } from "react"
import { Search } from "lucide-react"
import { Input } from "../ui/input"
import { AirpodCard } from "./product_card/AirpodCard"
import { airpods } from "./airpod/airpod"

export function AirPodsPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredAirpods = airpods.filter((item) =>
    `${item.name} ${item.series} ${item.color}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  )

  return (
    <div className="p-6 sm:p-8 gap-2">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-4xl sm:text-5xl font-bold mb-4">AirPods</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Enjoy wireless freedom and magical sound with AirPods. Click on any AirPods card to view details.
        </p>
      </div>

      {/* Search Bar */}
      <div className="flex items-center justify-center mt-6 mb-6 sm:mt-10 sm:mb-10">
        <div className="flex relative w-full max-w-xs sm:max-w-sm md:max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="Search AirPods..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 bg-gray-100 border-none focus:bg-white"
          />
        </div>
      </div>

      {/* Grid */}
      <div className="p-6 sm:p-8 gap-2 w-full max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 justify-items-center">
          {filteredAirpods.length > 0 ? (
            filteredAirpods.map((item, index) => (
              <AirpodCard
                key={index}
                id={item.id}
                name={item.name}
                series={item.series}
                color={item.color}
                price={item.price}
                images={item.images}
                isAvailable={item.isAvailable}
              />
            ))
          ) : (
            <p className="text-gray-500 col-span-full text-center">
              No AirPods found
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
