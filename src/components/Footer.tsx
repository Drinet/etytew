import { Award, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Award className="w-8 h-8 text-blue-400" />
              <div>
                <h3 className="text-2xl font-semibold">Hosted by Migle</h3>
                <p className="text-blue-400 font-medium">Superhost · 7 Years Experience</p>
              </div>
            </div>
            <p className="text-gray-400 leading-relaxed mb-6">
              With 7 years of hosting experience and Superhost status, Migle is dedicated to ensuring your stay is comfortable, memorable, and exceeds your expectations. Local knowledge and hospitality are at the heart of every booking.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-400">
                <Mail className="w-5 h-5 text-blue-400" />
                <span>Available for inquiries 24/7</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <Phone className="w-5 h-5 text-blue-400" />
                <span>Quick response guaranteed</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <MapPin className="w-5 h-5 text-blue-400" />
                <span>Callao Salvaje, Tenerife</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-6">Legal Information</h3>
            <div className="space-y-4 text-gray-400">
              <div className="bg-gray-800 rounded-lg p-4">
                <p className="font-semibold text-white mb-2">Registration Number</p>
                <p className="text-blue-400">VV-38-4-0106124</p>
              </div>
              <div className="bg-gray-800 rounded-lg p-4">
                <p className="font-semibold text-white mb-2">Compliance</p>
                <p>
                  This property is registered and complies with all Spanish legal requirements for vacation rentals. Licensed under the Canary Islands tourism regulations.
                </p>
              </div>
              <p className="text-sm">
                All bookings are subject to terms and conditions. Cancellation policies apply.
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} Callao Salvaje Triplex. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-gray-500">
              <button className="hover:text-blue-400 transition-colors">Privacy Policy</button>
              <button className="hover:text-blue-400 transition-colors">Terms of Service</button>
              <button className="hover:text-blue-400 transition-colors">Contact</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
