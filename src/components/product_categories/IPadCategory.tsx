import { Card, CardContent } from '../ui/card'
import { ImageWithFallback } from '../figma/ImageWithFallback'
import { Link } from 'react-router-dom'

export function IPadCategory() {
  return (

    <Link to="/ipad">
    <Card className="group cursor-pointer hover:shadow-lg transition-all duration-300 border-0 bg-gray-50 hover:bg-white">
      <CardContent className="p-0">
        <div className="relative overflow-hidden rounded-lg">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=300&fit=crop&crop=center"
            alt="iPad"
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300"></div>
        </div>
        <div className="p-6">
          <h3 className="text-xl mb-2 group-hover:text-blue-600 transition-colors">iPad</h3>
          <p className="text-gray-600">Touch, draw, create</p>
        </div>
      </CardContent>
    </Card></Link>
  )
}
