import { Search, ShoppingBag, User, Menu } from 'lucide-react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { useState } from 'react'
import { Link } from "react-router-dom"


export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
           <Link to="/" className="flex items-center space-x-2">
      <img 
        src="/IDS_LOGO.jpg" 
        alt="i Device Solutions Logo" 
        className="h-10 w-auto object-contain" 
      />
      <span className="font-medium text-xl">i Device Solutions<sup>&reg;</sup> </span>
    </Link>
          {/* Desktop Navigation */}
           <nav className="hidden md:flex items-center space-x-8">
      <Link to="/iphone" className="text-gray-800 hover:text-black transition-colors">
        iPhone
      </Link>
      <Link to="/ipad" className="text-gray-800 hover:text-black transition-colors">
        iPad
      </Link>
      <Link to="/mac" className="text-gray-800 hover:text-black transition-colors">
        Mac & iMac
      </Link>
      <Link to="/apple-watch" className="text-gray-800 hover:text-black transition-colors">
        Watch
      </Link>
      <Link to="/airpods" className="text-gray-800 hover:text-black transition-colors">
        AirPods
      </Link>
      <Link to="/accessories" className="text-gray-800 hover:text-black transition-colors">
        Accessories
      </Link>
    </nav>

          {/* Search and Actions */}
          <div className="flex items-center space-x-4">
            <div className="hidden sm:flex relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input 
                placeholder="Search products..." 
                className="w-64 pl-10 bg-gray-100 border-none focus:bg-white"
              />
            </div>
            <Button variant="ghost" size="icon">
              <User className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" className="relative">
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                0
              </span>
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-border py-4">
            <nav className="flex flex-col space-y-4">
              <Link 
                to="/iphone" 
                className="text-gray-800 hover:text-black transition-colors"
                onClick={() => setIsMenuOpen(false)} // close menu on click
              >
                iPhone
              </Link>
              <Link 
                to="/ipad" 
                className="text-gray-800 hover:text-black transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                iPad
              </Link>
              <Link 
                to="/mac" 
                className="text-gray-800 hover:text-black transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Mac & iMac
              </Link>
              <Link 
                to="/apple-watch" 
                className="text-gray-800 hover:text-black transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Watch
              </Link>
              <Link 
                to="/airpods" 
                className="text-gray-800 hover:text-black transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                AirPods
              </Link>
              <Link 
                to="/accessories" 
                className="text-gray-800 hover:text-black transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Accessories
              </Link>
            </nav>
            <div className="mt-4 pt-4 border-t border-border sm:hidden">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input 
                  placeholder="Search products..." 
                  className="w-full pl-10 bg-gray-100 border-none"
                />
              </div>
            </div>
          </div>
        )}

      </div>
    </header>
  )
}