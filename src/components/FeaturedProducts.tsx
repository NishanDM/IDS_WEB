import { Card, CardContent } from './ui/card'
import { Button } from './ui/button'
import { Badge } from './ui/badge'
import { ImageWithFallback } from './figma/ImageWithFallback'
import { Heart, Star, Eye } from 'lucide-react'

export function FeaturedProducts() {
  const products = [
    {
      id: 1,
      name: 'iPhone 17 Pro 256GB',
      price: 448000,
      originalPrice: null,
      image: 'https://www.apple.com/v/iphone-17-pro/a/images/overview/highlights/highlights_design_endframe__flnga0hibmeu_large.jpg',
      rating: 4.9,
      reviews: 1247,
      badge: 'New',
      colors: ['Deep Blue', 'Cosmic Orange', 'Silver']

    },
    {
      id: 2,
      name: 'iPad Pro 11" M4 256GB"',
      price: 450000,
      originalPrice: 480000,
      image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=300&fit=crop&crop=center',
      rating: 4.8,
      reviews: 892,
      badge: 'Sale',
      colors: ['Silver', 'Space Gray']
    },
    {
      id: 3,
      name: 'MacBook Air M4 13" 16GB - 256GB',
      price: 300000,
      originalPrice: null,
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=300&fit=crop&crop=center',
      rating: 4.9,
      reviews: 2156,
      badge: null,
      colors: ['Midnight', 'Starlight', 'Silver', 'Space Gray']
    },
    {
      id: 4,
      name: 'Apple Watch Ultra 2 49mm',
      price: 242000,
      originalPrice: null,
      image: 'https://images.unsplash.com/photo-1551816230-ef5deaed4a26?w=400&h=300&fit=crop&crop=center',
      rating: 4.7,
      reviews: 1834,
      badge: 'Popular',
      colors: ['Midnight', 'Starlight', 'Silver', 'Product RED']
    },
    {
      id: 5,
      name: 'AirPods Max',
      price: 150000,
      originalPrice: 160000,
      image: 'https://futureaudiophile.com/wp-content/uploads/2022/09/2-Apple-AirPodsMax-ManyColors-1024x683.jpg',
      rating: 4.8,
      reviews: 3241,
      badge: 'Sale',
      colors: ['White']
    },
    {
      id: 6,
      name: 'Mac Studio M2 Max 32GB - 512 SSD',
      price: 740000,
      originalPrice: null,
      image: 'https://www.zdnet.com/a/img/resize/aeb1855537e3552f0d9b014b7b72b516b0df7007/2022/03/29/57116e8f-3f9a-4589-b963-0f8ae4bdd86c/apple-mac-studio-cj-thumb.jpg?auto=webp&width=1280',
      rating: 4.9,
      reviews: 567,
      badge: null,
      colors: ['Silver']
    }
  ]

  const getBadgeVariant = (badge: string | null) => {
    switch (badge) {
      case 'New': return 'default'
      case 'Sale': return 'destructive'
      case 'Popular': return 'secondary'
      default: return 'default'
    }
  }

  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl mb-4">
            Featured Products
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our most popular and newest Apple products, carefully selected for you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <Card key={product.id} className="group hover:shadow-xl transition-all duration-300 bg-white border-0">
              <CardContent className="p-0">
                <div className="relative overflow-hidden">
                  {product.badge && (
                    <Badge 
                      variant={getBadgeVariant(product.badge)}
                      className="absolute top-4 left-4 z-10"
                    >
                      {product.badge}
                    </Badge>
                  )}
                  <Button 
                    variant="ghost" 
                    size="icon"
                    className="absolute top-4 right-4 z-10 bg-white/80 hover:bg-white"
                  >
                    <Heart className="w-4 h-4" />
                  </Button>
                  <ImageWithFallback
                    src={product.image}
                    alt={product.name}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                
                <div className="p-6">
                  <h3 className="text-lg mb-2 group-hover:text-blue-600 transition-colors">
                    {product.name}
                  </h3>
                  
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm">{product.rating}</span>
                    </div>
                    <span className="text-sm text-gray-500">({product.reviews} reviews)</span>
                  </div>

                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-2xl">Rs.{product.price}</span>
                    {product.originalPrice && (
                      <span className="text-lg text-gray-500 line-through">
                        Rs.{product.originalPrice}
                      </span>
                    )}
                  </div>

                  <div className="mb-4">
                    <p className="text-sm text-gray-600 mb-2">Available in:</p>
                    <div className="flex flex-wrap gap-1">
                      {product.colors.map((color) => (
                        <span key={color} className="text-xs bg-gray-100 px-2 py-1 rounded">
                          {color}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button className="flex-1 bg-blue-600 hover:bg-blue-700">
                      Add to Cart
                    </Button>
                    <Button variant="outline" size="icon">
                      <Eye className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="px-8">
            View All Products
          </Button>
        </div>
      </div>
    </section>
  )
}