import { Users, BedDouble, Bath, Home, Waves, Car } from 'lucide-react';

const highlights = [
  { icon: Users, label: '6 Guests', description: 'Spacious for families' },
  { icon: BedDouble, label: '2 Bedrooms', description: 'Comfortable sleeping' },
  { icon: Bath, label: '2 Bathrooms', description: 'Modern amenities' },
  { icon: Home, label: 'Private Rooftop', description: 'Exclusive terrace' },
  { icon: Waves, label: 'Communal Pool', description: 'Refreshing dips' },
  { icon: Car, label: 'Private Parking', description: 'Secure & convenient' },
];

export default function Highlights() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {highlights.map((item, index) => (
            <div key={index} className="text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-50 text-blue-600 mb-4 group-hover:bg-blue-600 group-hover:text-white transition-all">
                <item.icon className="w-8 h-8" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">{item.label}</h3>
              <p className="text-sm text-gray-500">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
