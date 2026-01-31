import { MapPin, Plane, UtensilsCrossed, Wine, Sun } from 'lucide-react';

const recommendations = [
  {
    icon: Sun,
    name: 'Delfin',
    type: 'Stunning Views',
    description: 'Perfect spot for watching the sunset with a cold drink',
  },
  {
    icon: Wine,
    name: 'Nebula',
    type: 'Cocktail Bar',
    description: 'Creative cocktails in a sophisticated atmosphere',
  },
  {
    icon: UtensilsCrossed,
    name: 'Masala',
    type: 'Indian Cuisine',
    description: 'Authentic flavors and warm hospitality',
  },
];

export default function Location() {
  return (
    <section className="py-20 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-light text-center mb-4 text-gray-900">
          Location & Local Tips
        </h2>
        <p className="text-center text-gray-600 mb-16 text-lg">
          Discover the best of Callao Salvaje
        </p>

        <div className="grid md:grid-cols-2 gap-12 mb-12">
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <MapPin className="w-8 h-8 text-blue-600" />
              <h3 className="text-2xl font-semibold text-gray-900">Callao Salvaje</h3>
            </div>
            <p className="text-gray-600 leading-relaxed mb-6">
              Nestled in the sunny south of Tenerife, Callao Salvaje is a peaceful coastal village that offers the perfect balance of tranquility and convenience. With year-round sunshine, pristine beaches just 3 minutes away, and a welcoming local community, it's the ideal base for your Canary Islands adventure.
            </p>
            <div className="flex items-center gap-3 text-gray-700">
              <Plane className="w-5 h-5 text-blue-600" />
              <span className="font-medium">Just 20 minutes from TFS Airport</span>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">Host's Recommendations</h3>
            <div className="space-y-6">
              {recommendations.map((place, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <place.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{place.name}</h4>
                    <p className="text-sm text-blue-600 mb-1">{place.type}</p>
                    <p className="text-sm text-gray-600">{place.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-blue-600 rounded-2xl p-8 text-white text-center">
          <h3 className="text-2xl font-semibold mb-2">Beach Life Awaits</h3>
          <p className="text-blue-100 text-lg">
            Stroll to the beach in just 3 minutes and sink your toes into volcanic black sand
          </p>
        </div>
      </div>
    </section>
  );
}
