import { Button } from './ui/button'
import { ImageWithFallback } from './figma/ImageWithFallback'


export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
      <div className="container mx-auto px-4 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <h1 className="text-4xl lg:text-6xl mb-6 tracking-tight">
              iPhone 17 series
            </h1>
            <p className="text-xl lg:text-2xl text-gray-600 mb-8 leading-relaxed">
              Aluminum design. Ceramic Shield 2 front. Black, White, Mist Blue, Sage, Lavender
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8">
                Buy Now
              </Button>
              <Button variant="outline" size="lg" className="px-8">
                Learn More
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="relative z-10">
              <ImageWithFallback
                src="/iphone17.jpg"
                alt="iPhone 15 Pro"
                className="w-full max-w-md mx-auto drop-shadow-2xl"
              />
            </div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </section>
  )
}