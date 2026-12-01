import React, { useEffect, useState } from 'react';
import { useScrollState } from './hooks/useScrollState';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BrandStory from './components/BrandStory';
import PerfumeCollection from './components/PerfumeCollection';
import ConceptModal from './components/ConceptModal';
import CreativeDirection from './components/CreativeDirection';
import OurJourney from './components/OurJourney';
import GlobalVision from './components/GlobalVision';
import PreferenceSurvey from './components/PreferenceSurvey';
import { INITIAL_SURVEY_FORM } from './data/concepts';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function EstorellaPage() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = window.localStorage.getItem('estorella-theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return 'dark';
  });

  const [selectedConcept, setSelectedConcept] = useState(null);
  const [surveyForm, setSurveyForm] = useState(INITIAL_SURVEY_FORM);
  const [submittedSurvey, setSubmittedSurvey] = useState(null);

  const { scrolled, progress, activeSection } = useScrollState();

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('estorella-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleShareFeedback = (concept) => {
    setSubmittedSurvey(null);
    setSurveyForm((prev) => ({
      ...prev,
      wishes: prev.wishes
        ? prev.wishes
        : `Inspired by the ${concept.name} concept study — `,
    }));
    setSelectedConcept(null);
    setTimeout(() => {
      const el = document.getElementById('preferences');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden">
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        scrolled={scrolled}
        progress={progress}
        activeSection={activeSection}
      />

      <main>
        <Hero />
        <BrandStory />
        <PerfumeCollection onSelectConcept={setSelectedConcept} />
        <CreativeDirection />
        <OurJourney />
        <GlobalVision />
        <PreferenceSurvey
          form={surveyForm}
          setForm={setSurveyForm}
          submittedData={submittedSurvey}
          setSubmittedData={setSubmittedSurvey}
        />
        <ContactSection />
      </main>

      <Footer theme={theme} />

      <ConceptModal
        concept={selectedConcept}
        onClose={() => setSelectedConcept(null)}
        onSelectConcept={setSelectedConcept}
        onShareFeedback={handleShareFeedback}
      />
    </div>
  );
}
