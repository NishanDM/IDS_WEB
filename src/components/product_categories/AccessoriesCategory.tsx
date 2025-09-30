import { Card, CardContent } from '../ui/card'
import { ImageWithFallback } from '../figma/ImageWithFallback'
import { Link } from 'react-router-dom'

export function AccessoriesCategory() {
  return (

    <Link to='/accessories'>
    <Card className="group cursor-pointer hover:shadow-lg transition-all duration-300 border-0 bg-gray-50 hover:bg-white">
      <CardContent className="p-0">
        <div className="relative overflow-hidden rounded-lg">
          <ImageWithFallback
            src="https://images.summitmedia-digital.com/spotph/images/2021/07/21/guide-to-apple-accessories-640-1626869984.jpg"
            alt="Accessories"
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300"></div>
        </div>
        <div className="p-6">
          <h3 className="text-xl mb-2 group-hover:text-blue-600 transition-colors">Accessories</h3>
          <p className="text-gray-600">Essential add-ons for your devices</p>
        </div>
      </CardContent>
    </Card></Link>
  )
}
