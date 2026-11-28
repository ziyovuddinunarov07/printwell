import { useEffect, useState } from 'react';
import type {
  Language,
  QuoteProductTypeKey,
  SelectedDesignHandoff,
} from './types/printwell';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { TrustedBySection } from './components/TrustedBySection';
import { ServicesSection } from './components/ServicesSection';
import { AiPackagingStudio } from './components/AiPackagingStudio';
import { ProjectsSection } from './components/ProjectsSection';
import { AboutPillarsSection } from './components/AboutPillarsSection';
import { QuoteFormSection } from './components/QuoteFormSection';
import { Footer } from './components/Footer';

export default function App() {
  const [language, setLanguage] = useState<Language>('ru');
  const [attachedDesign, setAttachedDesign] = useState<SelectedDesignHandoff | null>(null);
  const [prefillService, setPrefillService] = useState<{
    productType: QuoteProductTypeKey;
    note: string;
    nonce: number;
  } | null>(null);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOrderAiDesign = (handoff: SelectedDesignHandoff) => {
    setPrefillService(null);
    setAttachedDesign(handoff);
    scrollToSection('quote');
  };

  const handleOrderServiceOrProject = (
    productType: QuoteProductTypeKey,
    label: string
  ) => {
    setAttachedDesign(null);
    setPrefillService({
      productType,
      note: `${label}`,
      nonce: Date.now(),
    });
    scrollToSection('quote');
  };

  return (
    <div className="min-h-screen bg-[#07080C] text-white">
      <Header
        language={language}
        onLanguageChange={setLanguage}
        onQuoteClick={() => scrollToSection('quote')}
      />

      <main>
        <HeroSection
          language={language}
          onStartStudio={() => scrollToSection('ai-studio')}
          onStartQuote={() => scrollToSection('quote')}
        />

        <TrustedBySection language={language} />

        <ServicesSection
          language={language}
          onSelectServiceQuote={handleOrderServiceOrProject}
        />

        <AiPackagingStudio
          language={language}
          onOrderDesign={handleOrderAiDesign}
        />

        <ProjectsSection
          language={language}
          onOrderSimilar={handleOrderServiceOrProject}
        />

        <AboutPillarsSection language={language} />

        <QuoteFormSection
          language={language}
          attachedDesign={attachedDesign}
          onDetachDesign={() => setAttachedDesign(null)}
          prefillService={prefillService}
        />
      </main>

      <Footer language={language} />
    </div>
  );
}
