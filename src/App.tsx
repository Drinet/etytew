import Hero from './components/Hero';
import Highlights from './components/Highlights';
import Experience from './components/Experience';
import Gallery from './components/Gallery';
import Location from './components/Location';
import Reviews from './components/Reviews';
import BookingForm from './components/BookingForm';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Hero />
      <Highlights />
      <Experience />
      <Gallery />
      <Location />
      <Reviews />
      <BookingForm />
      <Footer />
    </div>
  );
}

export default App;
