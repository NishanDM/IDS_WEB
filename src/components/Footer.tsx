import { Input } from './ui/input'
import { Button } from './ui/button'
import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react'
import PaymentMethods from "./PaymentMethods";

export function Footer() {
  const footerSections = [
    {
      title: 'Shop',
      links: [
        'iPhone',
        'iPad',
        'Mac',
        'Apple Watch',
        'AirPods',
        'Accessories'
      ]
    },
    {
      title: 'Support',
      links: [
        'Customer Service',
        'Tech Support',
        'Warranty',
        'Returns',
        'Repair Services',
        'Contact Us'
      ]
    },
    {
      title: 'Services',
      links: [
        'Apple Care',
        'Trade In',
        'Financing',
        'Business',
        'Education',
        'Gift Cards'
      ]
    },
    {
      title: 'About',
      links: [
        'About Apple',
        'Careers',
        'Press Info',
        'Privacy Policy',
        'Terms of Service',
        'Environmental'
      ]
    }
  ]

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              
              <span className="font-medium text-xl">i Device Solutions</span>
            </div>
            <p className="text-gray-400 mb-6 max-w-xs">
              Discover the latest Apple products and accessories. Experience innovation at its finest.
            </p>
            
            {/* Newsletter */}
            <div className="mb-6">
              <h4 className="mb-3">Stay Updated</h4>
              <p className="text-gray-400 text-sm mb-3">
                Get the latest news and exclusive offers
              </p>
              <div className="flex gap-2">
                <Input 
                  placeholder="Enter your email"
                  className="bg-gray-800 border-gray-700 text-white placeholder-gray-400"
                />
                <Button className="bg-blue-600 hover:bg-blue-700 shrink-0">
                  Subscribe
                </Button>
              </div>
              <PaymentMethods/>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4">
              <Button variant="ghost" size="icon" className="hover:bg-gray-800">
                <Facebook className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:bg-gray-800">
                <Twitter className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:bg-gray-800">
                <Instagram className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:bg-gray-800">
                <Youtube className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Footer Links */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h4 className="mb-4">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link}>
                    <a 
                      href="#" 
                      className="text-gray-400 hover:text-white transition-colors text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex flex-wrap gap-6 text-sm text-gray-400">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
              <a href="#" className="hover:text-white transition-colors">Accessibility</a>
            </div>
            <p className="text-sm text-gray-400">
              © 2024 Apple Store. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}