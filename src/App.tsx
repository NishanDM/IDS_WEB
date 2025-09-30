import { Header } from './components/Header'
import Hero from './components/Hero'
import { ProductCategories } from './components/ProductCategories'
import { FeaturedProducts } from './components/FeaturedProducts'
import { Footer } from './components/Footer'
import ContactUs from "./components/ContactUs";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

import { IPhonePage } from './components/product_catagories_pages/IPhonePage'
import { IPadPage } from './components/product_catagories_pages/IPadPage'
import { MacPage } from './components/product_catagories_pages/MacPage'
import { AppleWatchPage } from './components/product_catagories_pages/AppleWatchPage'
import { AirPodsPage } from './components/product_catagories_pages/AirPodsPage'
import { AccessoriesPage } from './components/product_catagories_pages/AccessoriesPage'

import { IPhoneDetails } from "./components/product_catagories_pages/iphone/IPhoneDetails"
import { IPadDetails } from "./components/product_catagories_pages/ipad/IPadDetails"
import { MacDetails } from "./components/product_catagories_pages/mac/MacDetails"
import { AppleWatchDetails } from "./components/product_catagories_pages/applewatch/AppleWatchDetails"
import { AirpodsDetails } from "./components/product_catagories_pages/airpod/AirpodsDetails"
import { AccessoriesDetails } from "./components/product_catagories_pages/accessories/AccessoriesDetails"
import ScrollToTop from "./components/ScrollToTop";

import OurLocation from './components/OurLocation'


export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-white">
        <Header />
        <main>
          <Routes>
            {/* Home page layout */}
            <Route
              path="/"
              element={
                <>
                  <Hero />
                  <ProductCategories />
                  <FeaturedProducts />
                </>
              }
            />

            {/* Category pages */}
            {/* iphones */}
            <Route path="/iphone" element={<IPhonePage />} />
            <Route path="/iphone/:id" element={<IPhoneDetails />} />

            {/* ipads */}
            <Route path="/ipad" element={<IPadPage />} />
            <Route path="/ipad/:id" element={<IPadDetails />} />

              {/* mac */}
            <Route path="/mac" element={<MacPage />} />
            <Route path="/mac/:id" element={<MacDetails />} />

            {/* apple-watch */}
            <Route path="/apple-watch" element={<AppleWatchPage />} />
             <Route path="/apple-watch/:id" element={<AppleWatchDetails />} />

             {/* airpods */}
            <Route path="/airpods" element={<AirPodsPage />} />
            <Route path="/airpods/:id" element={<AirpodsDetails />} />

            {/* accessories */}
            <Route path="/accessories" element={<AccessoriesPage />} />
            <Route path="/accessories/:id" element={<AccessoriesDetails />} />
          </Routes>
        </main>
        <ContactUs/>
        <OurLocation/>
        <Footer />
      </div>
    </Router>
  )
}
