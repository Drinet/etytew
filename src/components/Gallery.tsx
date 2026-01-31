import { useState } from 'react';
import { X } from 'lucide-react';

const images = [
  'https://a0.muscache.com/im/pictures/774e7fd8-9cb6-4949-803e-43e94db2dcd5.jpg?aki_policy=xx_large',
  'https://a0.muscache.com/im/pictures/c1b154f8-e7ce-405c-8754-7731543078f4.jpg?aki_policy=xx_large',
  'https://a0.muscache.com/im/pictures/dc49a32e-5da9-48ac-ab61-f2a1998a39f3.jpg?im_w=720',
  'https://a0.muscache.com/im/pictures/ed725e5f-2874-4f7d-b750-986db91f4629.jpg?im_w=720',
  'https://a0.muscache.com/im/pictures/29388a53-264c-4827-94f0-324c553e6860.jpg?im_w=1200',
  'https://a0.muscache.com/im/pictures/afc09603-658d-4374-b994-2693d72b2b05.jpg?im_w=720',
  'https://a0.muscache.com/im/pictures/297c127e-bfbf-45ac-afda-7a4cc70d9f9f.jpg?im_w=720',
  'https://a0.muscache.com/im/pictures/59d7dfa9-3686-45d1-89ba-9bc7a32bca5e.jpg?im_w=1200',
  'https://a0.muscache.com/im/pictures/7cfc6686-aa7d-4361-8847-efec2dd98ac5.jpg?im_w=720',
  'https://a0.muscache.com/im/pictures/5c4281b3-0f65-43f1-ab7e-8e91070b5072.jpg?im_w=1200',
  'https://a0.muscache.com/im/pictures/335b0e11-7b18-40d5-9268-834181e5b93d.jpg?im_w=720',
  'https://a0.muscache.com/im/pictures/c130fea9-ebeb-429f-a2a2-4176d4ca1e1c.jpg?im_w=720',
  'https://a0.muscache.com/im/pictures/d3d3c590-1b80-420c-b2bf-43432aaf4f2a.jpg?im_w=1200',
  'https://a0.muscache.com/im/pictures/e71b8afe-f5ce-44d8-bdec-e32d539f0c76.jpg?im_w=720',
  'https://a0.muscache.com/im/pictures/fbdfdc5e-5980-47e0-b856-a398659351e1.jpg?im_w=720',
  'https://a0.muscache.com/im/pictures/d405bdcb-1cec-4544-b9dd-72cf1c662348.jpg?im_w=1200',
  'https://a0.muscache.com/im/pictures/2b377082-3ee5-49b5-bb57-49e87a868992.jpg?im_w=720',
  'https://a0.muscache.com/im/pictures/cfc12fe2-4e5e-44a4-a2f0-1179c4fdee9f.jpg?im_w=720',
  'https://a0.muscache.com/im/pictures/e1235a57-c181-4d6a-a6f9-1a8bccaccefc.jpg?im_w=720',
  'https://a0.muscache.com/im/pictures/1b5bc352-99c4-4aa5-8fc2-0eecbab903dd.jpg?im_w=720',
  'https://a0.muscache.com/im/pictures/13835f3d-bfab-49fb-acb8-fa1d58f0136b.jpg?im_w=720',
  'https://a0.muscache.com/im/pictures/ec829bc8-9239-4cd8-b1ec-24f3edddf498.jpg?im_w=720',
  'https://a0.muscache.com/im/pictures/8b2c6fe2-2ef3-4365-801e-19a421ef869c.jpg?im_w=720',
  'https://a0.muscache.com/im/pictures/3ca736dc-d039-4302-bb40-a425dd43a314.jpg?im_w=720',
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-light text-center mb-4 text-gray-900">
          Gallery
        </h2>
        <p className="text-center text-gray-600 mb-16 text-lg">
          A visual journey through your home away from home
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {images.map((image, index) => (
            <div
              key={index}
              className="relative aspect-square overflow-hidden rounded-lg cursor-pointer group"
              onClick={() => setSelectedImage(image)}
            >
              <img
                src={image}
                alt={`Property view ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all"></div>
            </div>
          ))}
        </div>
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 text-white p-2 hover:bg-white/10 rounded-full transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X className="w-8 h-8" />
          </button>
          <img
            src={selectedImage}
            alt="Full size view"
            className="max-w-full max-h-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}
