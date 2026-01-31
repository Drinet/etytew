import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: 'Sam',
    rating: 5,
    text: 'Amazing place with stunning views! The rooftop terrace was our favorite spot. Migle was incredibly responsive and helpful throughout our stay.',
    date: 'October 2024',
  },
  {
    name: 'Duncan',
    rating: 5,
    text: 'Perfect for our family vacation. The kids loved the pool and the apartment had everything we needed. The location is quiet but close to everything.',
    date: 'September 2024',
  },
  {
    name: 'Sasha',
    rating: 5,
    text: 'Beautifully designed space with wonderful ocean views. The sunset from the rooftop is unforgettable. Would definitely recommend and return!',
    date: 'August 2024',
  },
];

export default function Reviews() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light mb-4 text-gray-900">
            What Our Guests Say
          </h2>
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="text-2xl font-semibold text-gray-900">4.89</span>
          </div>
          <p className="text-gray-600">Based on verified guest reviews</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow relative"
            >
              <Quote className="w-10 h-10 text-blue-200 mb-4" />
              <div className="flex mb-3">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed italic">
                "{review.text}"
              </p>
              <div className="pt-4 border-t border-blue-100">
                <p className="font-semibold text-gray-900">{review.name}</p>
                <p className="text-sm text-gray-500">{review.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
