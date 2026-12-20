import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PromoVideoSection } from './components/PromoVideoSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ServicesSection } from './components/ServicesSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedWebsiteType, setSelectedWebsiteType] = useState('');

  const scrollToContact = (websiteType?: string) => {
    if (websiteType) {
      setSelectedWebsiteType(websiteType);
    }
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#080808] text-white flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-white focus:px-4 focus:py-2 focus:text-[#080808] focus:font-semibold"
      >
        Skip to main content
      </a>

      <Navbar onStartProject={() => scrollToContact()} />

      <main id="main-content" className="flex-1">
        <HeroSection onStartProject={() => scrollToContact()} />
        <PromoVideoSection />
        <PortfolioSection />
        <ServicesSection onSelectService={(type) => scrollToContact(type)} />
        <AboutSection />
        <ContactSection preselectedWebsiteType={selectedWebsiteType} />
      </main>

      <Footer />
    </div>
  );
}
