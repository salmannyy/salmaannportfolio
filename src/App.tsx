import { useState } from 'react';
import { BackgroundOrbs } from './components/BackgroundOrbs';
import { Sidebar } from './components/Sidebar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { EducationSection } from './components/EducationSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { useActiveSection } from './hooks/useActiveSection';
import './index.css';

const sectionIds = ['home', 'about', 'skills', 'education', 'portfolio', 'contact'];

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeSection = useActiveSection(sectionIds);

  return (
    <div className="font-inter relative">
      <BackgroundOrbs />
      <Sidebar
        activeSection={activeSection}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />
      <main className="lg:ml-[240px] relative z-10">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <EducationSection />
        <PortfolioSection />
        <ContactSection />
        <Footer />
      </main>
    </div>
  );
}

export default App;
