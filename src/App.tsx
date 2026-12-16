import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { DentistsSection } from './components/DentistsSection';
import { AppointmentSection } from './components/AppointmentSection';
import { GallerySection } from './components/GallerySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { DENTAL_SERVICES } from './data/clinicData';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>(DENTAL_SERVICES[0].title);

  const handleSelectServiceAndScroll = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    const bookingEl = document.getElementById('appointment');
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-teal-700 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <ServicesSection onEnquireService={handleSelectServiceAndScroll} />
        <WhyChooseSection />
        <DentistsSection />
        <AppointmentSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
        />
        <GallerySection />
        <TestimonialsSection />
        <ContactSection />
      </main>

      <Footer onSelectService={handleSelectServiceAndScroll} />
    </div>
  );
}
