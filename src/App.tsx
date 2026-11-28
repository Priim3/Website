import { useCallback, useEffect, useState } from 'react';
import { SITE_CONFIG } from './config/siteConfig';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { HowWeWorkSection } from './components/HowWeWorkSection';
import { GallerySection } from './components/GallerySection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>(
    SITE_CONFIG.services[0].shortLabel,
  );
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => {
      setMapsQuotaExceeded(true);
    };
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  const scrollToContact = useCallback(() => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectService = useCallback(
    (serviceLabel: string) => {
      setSelectedService(serviceLabel);
      scrollToContact();
    },
    [scrollToContact],
  );

  const handleMapsQuotaExceeded = useCallback(() => {
    setMapsQuotaExceeded(true);
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Compact top-level Google Maps Platform quota notice (shown only if quota is hit) */}
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar onRequestQuote={scrollToContact} />

      <main>
        <HeroSection onRequestQuote={scrollToContact} />
        <AboutSection />
        <ServicesSection onSelectService={handleSelectService} />
        <WhyChooseUsSection />
        <HowWeWorkSection />
        <GallerySection />
        <FaqSection />
        <ContactSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
          mapsQuotaExceeded={mapsQuotaExceeded}
          onMapsQuotaExceeded={handleMapsQuotaExceeded}
        />
      </main>

      <Footer />
      <FloatingActions />
    </div>
  );
}
