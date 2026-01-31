import { Sun, Eye, Baby } from 'lucide-react';

export default function Experience() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-blue-50">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-light text-center mb-4 text-gray-900">
          The Experience
        </h2>
        <p className="text-center text-gray-600 mb-16 text-lg">
          Discover three levels of modern Mediterranean living
        </p>

        <div className="space-y-12">
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                <Sun className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-3">Triplex Living</h3>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    <span className="font-semibold text-gray-800">Entrance Level:</span> Step into an open-plan haven where the kitchen, dining, and living areas flow seamlessly together. The modern kitchen is fully equipped for culinary adventures, while the spacious living room invites relaxation. A convenient bathroom completes this level.
                  </p>
                  <p>
                    <span className="font-semibold text-gray-800">Sleeping Level:</span> Ascend to find two serene bedrooms designed for restful nights. The master bedroom features a luxurious double bed and direct access to a furnished balcony with captivating ocean views. The second bedroom offers twin beds, perfect for children or friends. A second modern bathroom serves this floor.
                  </p>
                  <p>
                    <span className="font-semibold text-gray-800">Rooftop Level:</span> Your private sanctuary awaits. This expansive terrace is your personal paradise, complete with comfortable outdoor furniture, a BBQ for sunset grilling, and uninterrupted views of the Atlantic Ocean. It's the perfect spot for morning coffee or evening cocktails under the stars.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                  <Baby className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-gray-900 mb-3">Family Friendly</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Traveling with little ones? We've got you covered. The apartment is equipped with a baby cot, high chair, and children's dinnerware. Safety gates on the stairs and balconies provide peace of mind, while the communal pool area is perfect for family fun in the sun.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                  <Eye className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-gray-900 mb-3">Ocean Views</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Wake up to the sight of the shimmering Atlantic. From the master bedroom balcony to the rooftop terrace, ocean views accompany your every moment. Watch the sunset paint the sky in warm hues while you dine alfresco, or simply lose yourself in the endless blue horizon.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
