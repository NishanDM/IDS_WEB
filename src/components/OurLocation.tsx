import { MapPin } from "lucide-react";

export default function OurLocation() {
  return (
    <section className="bg-gray-50 py-16 h-full">
      <div className="container mx-auto px-4 lg:px-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl mb-4">Our Location</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Visit our store at Colombo 06. You can easily find us on the map
            below.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Location Info */}
          <div className="flex items-start space-x-4 ml-10">
            <MapPin className="w-8 h-8 text-blue-600 mt-1" />
            <div>
              <h3 className="text-xl font-semibold mb-2">Our Store</h3>
              <p>#56, Supun Arcade,</p>
              <p>Shop 02, Colombo 06,</p>
              <p>Sri Lanka</p>
            </div>
          </div>

          {/* Google Map Embed */}
          <div className="w-full h-[400px] rounded-lg overflow-hidden shadow-md">
            <iframe
              title="Our Shop Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.120254460775!2d79.8607261!3d6.8761928!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae25bb860548d8d%3A0x456b7cb33c01a0cb!2si%20Device%20Solutions%20(Pvt)%20Ltd!5e0!3m2!1sen!2slk!4v1758303792116!5m2!1sen!2slk"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
