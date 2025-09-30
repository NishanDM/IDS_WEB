import { IPhoneCategory } from './product_categories/IPhoneCategory'
import { IPadCategory } from './product_categories/IPadCategory'
import { MacCategory } from './product_categories/MacCategory'
import { AppleWatchCategory } from './product_categories/AppleWatchCategory'
import { AirPodsCategory } from './product_categories/AirPodsCategory'
import { AccessoriesCategory } from './product_categories/AccessoriesCategory'

export function ProductCategories() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl mb-4">
            Explore our products
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover the latest innovations and find the perfect Apple device for your lifestyle.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <IPhoneCategory />
          <IPadCategory />
          <MacCategory />
          <AppleWatchCategory />
          <AirPodsCategory />
          <AccessoriesCategory />
        </div>
      </div>
    </section>
  )
}
