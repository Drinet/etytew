import { ArrowRight } from 'lucide-react';

export default function Hero() {
  const scrollToBooking = () => {
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://i.ibb.co/35mjDKV6/774e7fd8-9cb6-4949-803e-43e94db2dcd5.jpg)',
        }}
      >
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-light mb-6 tracking-tight leading-tight">
          Your Sun-Drenched Escape in Southern Tenerife
        </h1>
        <p className="text-xl md:text-2xl font-light mb-8 leading-relaxed opacity-95">
          Modern 3-level triplex with private rooftop terrace, BBQ, and breathtaking ocean views. Just 3 minutes from the beach.
        </p>
        <button
          onClick={scrollToBooking}
          className="inline-flex items-center gap-2 bg-white text-gray-900 px-8 py-4 rounded-full text-lg font-medium hover:bg-gray-100 transition-all transform hover:scale-105 shadow-xl"
        >
          Check Availability
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}
