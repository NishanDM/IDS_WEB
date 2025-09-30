// src/components/cards/AccessoryCard.tsx
import { Card, CardContent } from "../../ui/card"
import { ImageWithFallback } from "../../figma/ImageWithFallback"
import { Heart, Tag } from "lucide-react"
import { Link } from "react-router-dom"

interface AccessoryCardProps {
  id: string
  name: string
  category: string
  compatibility: string
  color: string
  price: string
  images: string[]
  isAvailable: boolean
}

export function AccessoryCard({
  id,
  name,
  category,
  compatibility,
  color,
  price,
  images,
  isAvailable,
}: AccessoryCardProps) {
  return (
    <Link to={`/accessories/${id}`} className="block">
      <Card className="group relative hover:shadow-xl transition-all duration-300 border rounded-2xl bg-white w-64 mx-auto h-[440px] flex flex-col overflow-hidden">
        {/* Wishlist Icon */}
        <button
          className="absolute top-3 right-3 z-10 rounded-full bg-white/90 p-2 text-gray-500 hover:text-red-500 hover:bg-white transition-colors shadow-sm"
          aria-label="Add to wishlist"
        >
          <Heart className="w-5 h-5" />
        </button>

        <CardContent className="p-0 flex flex-col h-full">
          {/* Image Section */}
          <div className="relative overflow-hidden rounded-t-2xl h-48 bg-gray-50">
            <ImageWithFallback
              src={images[0]}
              alt={name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Text Section */}
          <div className="flex flex-col flex-grow p-4 sm:p-5">
            <h3 className="text-lg font-semibold mb-2 group-hover:text-blue-600 transition-colors line-clamp-1">
              {name}
            </h3>

            <div className="flex flex-col gap-1 text-sm text-gray-500">
              <p>Category: {category}</p>
              <p>Compatibility: {compatibility}</p>
              <p>Color: {color}</p>
            </div>

            {/* Price + Availability */}
            <div className="mt-auto pt-4 flex items-center justify-between">
              <div className="flex items-center gap-2 text-lg font-bold text-black">
                <Tag className="w-5 h-5 text-green-600" />
                <span>{price}</span>
              </div>

              <span
                className={`px-3 py-1 text-xs rounded-full ${
                  isAvailable
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-600"
                }`}
              >
                {isAvailable ? "In Stock" : "Out of Stock"}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
