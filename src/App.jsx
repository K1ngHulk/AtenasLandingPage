import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import GalleryCarousel from './components/GalleryCarousel';
import LocationSection from './components/LocationSection';
import TypologiesSection from './components/TypologiesSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import Lightbox from './components/Lightbox';
import { COMMON_AREAS_GALLERY, INTERIORS_GALLERY } from './data/landingData';

export default function App() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <AboutSection />

        <GalleryCarousel
          id="areas"
          label="Descubre nuestros espacios"
          titlePrefix="Áreas"
          titleBold="comunes"
          items={COMMON_AREAS_GALLERY}
          direction="right"
          ariaLabel="Galería de áreas comunes"
          onSelectImage={setSelectedImage}
        />

        <GalleryCarousel
          id="interiores"
          label="Diseñados para ti"
          titlePrefix="Nuestros"
          titleBold="interiores"
          items={INTERIORS_GALLERY}
          direction="left"
          tinted
          ariaLabel="Galería de interiores"
          onSelectImage={setSelectedImage}
        />

        <LocationSection />
        <TypologiesSection />
        <ContactSection />
      </main>

      <Footer />
      <Lightbox image={selectedImage} onClose={() => setSelectedImage(null)} />
    </>
  );
}

