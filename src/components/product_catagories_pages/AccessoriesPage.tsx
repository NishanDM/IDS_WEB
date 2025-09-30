// src/pages/AccessoriesPage.tsx
import { useState } from "react"
import { Search } from "lucide-react"
import { Input } from "../ui/input"
import { AccessoryCard } from "./product_card/AccessoryCard"
import { accessories } from "./accessories/accessories"

export function AccessoriesPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredAccessories = accessories.filter((item) =>
    `${item.name} ${item.category} ${item.compatibility} ${item.color}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  )

  return (
    <div className="p-6 sm:p-8 gap-2">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-4xl sm:text-5xl font-bold mb-4">Accessories</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Essential add-ons designed to complement your Apple devices.
        </p>
      </div>
      <div className="mb-6"></div>

      {/* Search Bar */}
      <div className="flex items-center justify-center mt-6 mb-6 sm:mt-10 sm:mb-10">
        <div className="flex relative w-full max-w-xs sm:max-w-sm md:max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="Search accessories..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 bg-gray-100 border-none focus:bg-white"
          />
        </div>
      </div>

      {/* Grid */}
      <div className="p-6 sm:p-8 gap-2 w-full max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 justify-items-center">
          {filteredAccessories.length > 0 ? (
            filteredAccessories.map((item) => (
              <AccessoryCard key={item.id} {...item} />
            ))
          ) : (
            <p className="text-gray-500 col-span-full text-center">
              No accessories found
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
