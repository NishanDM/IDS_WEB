import { Input } from './ui/input'
import { Button } from './ui/button'
import { MapPin, Phone, Mail } from "lucide-react";

export default function ContactUs() {
  return (
    <section className="bg-gray-50 py-16 h-full">
      <div className="container mx-auto px-4 lg:px-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl mb-4">Contact Us</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Let us know how we can help. Reach out with any questions, concerns, or suggestions and we will get back to you as quickly as possible.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
    <div className="space-y-8">
      {/* Location */}
      <div className="flex items-start space-x-4 mb-8 ml-10">
        <MapPin className="w-6 h-6 text-blue-600 mt-1" />
        <div>
          <h3 className="text-xl font-semibold mb-2">Location</h3>
          <p>#56, Supun Arcade,</p>
          <p>Shop 02, Colombo 06,</p>
          <p>Sri Lanka</p>
        </div>
      </div>

      {/* Phone Numbers */}
      <div className="flex items-start space-x-4 mb-8 ml-10">
        <Phone className="w-6 h-6 text-green-600 mt-1" />
        <div>
          <h3 className="text-xl font-semibold mb-2">Call Us Anytime</h3>
          <p>+94 777 142 502</p>
          <p>+94 777 142 402</p>
          <p>+94 112 500 990</p>
        </div>
      </div>

      {/* Email */}
      <div className="flex items-start space-x-4 mb-8 ml-10">
        <Mail className="w-6 h-6 text-red-600 mt-1" />
        <div>
          <h3 className="text-xl font-semibold mb-2">Send Mail</h3>
          <p>info@idevice.lk</p>
        </div>
      </div>
    </div>

          {/* Contact Form */}
          <form className="bg-white p-8 rounded-lg  shadow-md space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block mb-2 font-medium px-1 mt-4 pl-25 ">Name</label>
                <div className='pl-25'>
                  <Input placeholder="Your Name" className="w-96 px-4 bg-gray-100 border-none focus:bg-white" />
                </div>
            </div>

            <div>
              <label className="block mb-2 font-medium px-1 pl-25">Contact Number</label>
              <div className='pl-25'>
                <Input placeholder="Your Contact Number" className="w-96 px-4 bg-gray-100 border-none focus:bg-white" />
              </div>
            </div>

            <div>
              <label className="block mb-2 font-medium px-1 pl-25">Email</label>
              <div className='pl-25'>
                <Input type="email" placeholder="Your Email" className="w-96 px-4 bg-gray-100 border-none focus:bg-white" />
              </div>
            </div>
          </div>
        <div>
    <label className="block mb-2 font-medium mt-4 px-1 pl-25">Message</label>
    <div className='pl-25 mb-8 ml-8'>
      <textarea
      placeholder="Your Message"
      className="w-96 px-4 py-2  bg-gray-100 border-none focus:bg-white"
      rows={5}
    ></textarea>
    </div>
  </div>
</form>
<div className=''>
</div>
  <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white w-full mt-4">
    Send Message
  </Button>
        </div>
      </div>
    </section>
  )
}
