import Preloader from './components/Preloader/Preloader';
import HeroSection from './components/HeroSection/HeroSection';
import AboutSection from './components/AboutSection/AboutSection';
import RoomsCarouselSection from './components/RoomsCarouselSection/RoomsCarouselSection';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <main className="min-h-screen bg-black">
      <Preloader />
      <HeroSection />
      <AboutSection />
      <RoomsCarouselSection />
      <Footer />
    </main>
  );
}

export default App;
