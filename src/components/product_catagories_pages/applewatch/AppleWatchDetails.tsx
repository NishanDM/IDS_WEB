// src/data/AppleWatchDetails.tsx
import { useParams } from "react-router-dom"
import { useState } from "react"
import { applewatches } from "./applewatch"
import { ImageWithFallback } from "../../figma/ImageWithFallback"
import { Truck, ShieldCheck, ChevronLeft, ChevronRight } from "lucide-react"

export function AppleWatchDetails() {
  const { id } = useParams<{ id: string }>()
  const watch = applewatches.find((p) => p.id === id)

  const [currentIndex, setCurrentIndex] = useState(0)

  if (!watch) {
    return <p className="text-center text-red-500 mt-10">Apple Watch not found</p>
  }

  const prevImage = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? watch.images.length - 1 : prev - 1
    )
  }

  const nextImage = () => {
    setCurrentIndex((prev) =>
      prev === watch.images.length - 1 ? 0 : prev + 1
    )
  }

  return (
    <div className="p-6 sm:p-10 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        
        {/* Images Section */}
        <div className="flex flex-col items-center">
          {/* Main Image with arrows */}
          <div className="relative w-72 h-72 sm:w-96 sm:h-96 bg-gray-50 rounded-2xl shadow-md flex items-center justify-center">
            <ImageWithFallback
              src={watch.images[currentIndex]}
              alt={watch.name}
              className="w-full h-full object-contain p-4"
            />

            {/* Left Arrow */}
            <button
              onClick={prevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white shadow hover:bg-gray-100"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Right Arrow */}
            <button
              onClick={nextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white shadow hover:bg-gray-100"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Thumbnails */}
          <div className="flex gap-2 mt-4 flex-wrap justify-center">
            {watch.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-16 h-16 sm:w-20 sm:h-20 rounded-lg border ${
                  idx === currentIndex ? "border-blue-500" : "border-gray-300"
                } overflow-hidden`}
              >
                <img
                  src={img}
                  alt={`Thumbnail ${idx}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Details Section */}
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold mb-2">{watch.name}</h1>
          <p className="text-gray-600 mb-4 text-sm sm:text-base">
            {watch.series} – {watch.size} – {watch.color}
          </p>
          <p className="text-xl sm:text-2xl font-bold text-green-700 mb-6">
            {watch.price}
          </p>

          {/* Specs */}
          <div className="mb-6">
            <h2 className="text-lg sm:text-xl font-semibold mb-2">Specifications</h2>
            <ul className="space-y-1 text-gray-700 text-sm sm:text-base">
              {Object.entries(watch.specs).map(([key, val]) => (
                <li key={key}>
                  <span className="font-medium capitalize">{key}: </span>
                  {val}
                </li>
              ))}
            </ul>
          </div>

          {/* Payments */}
          <div className="mb-6">
            <h2 className="text-lg sm:text-xl font-semibold mb-2">Payment Options</h2>
            <ul className="flex gap-2 sm:gap-4 text-gray-700 flex-wrap">
              {watch.payments.map((method, idx) => (
                <li
                  key={idx}
                  className="px-3 py-1 text-xs sm:text-sm rounded-full border bg-gray-50"
                >
                  {method}
                </li>
              ))}
            </ul>
            {/* Payment Logos */}
<div className="flex gap-2 mt-2 items-center">
  <img
    src="https://logos-world.net/wp-content/uploads/2020/06/Visa-Logo-1992.png"
    alt="Visa"
    className="h-8 sm:h-8 w-auto object-contain"
  />
  <img
    src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/2560px-Mastercard-logo.svg.png"
    alt="MasterCard"
    className="h-8 sm:h-8 w-auto object-contain"
  />
  <img
    src="https://logos-world.net/wp-content/uploads/2020/11/American-Express-Logo.png"
    alt="Amex"
    className="h-8 sm:h-8 w-auto object-contain"
  />
  <img
    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTK2Ahl7yU4JKPhUb6N3pBAOVFdRBbbHT4hEQ&s"
    alt="KOKO"
    className="h-8 sm:h-8 w-auto object-contain"
  />
</div>
          </div>

          {/* Delivery & Warranty */}
          <div className="flex flex-col gap-3 text-sm sm:text-base">
            <div className="flex items-center gap-2 text-gray-700">
              <Truck className="w-5 h-5 text-blue-600" /> Delivery: {watch.delivery}
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <ShieldCheck className="w-5 h-5 text-green-600" /> Warranty: {watch.warranty}
            </div>
          </div>

          {/* CTA */}
          {watch.isAvailable ? (
            <button className="mt-8 w-full py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition">
              Buy Now
            </button>
          ) : (
            <button className="mt-8 w-full py-3 rounded-xl bg-gray-400 text-white font-semibold cursor-not-allowed">
              Out of Stock
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
