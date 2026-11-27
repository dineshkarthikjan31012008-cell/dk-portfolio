import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { AchievementsSection } from './components/AchievementsSection';
import { ContactSection } from './components/ContactSection';
import { CustomCursor } from './components/CustomCursor';
import { CyberBackground } from './components/CyberBackground';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { SkillsSection } from './components/SkillsSection';
import { SmoothScrollProvider } from './context/SmoothScrollContext';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>
        <div className="relative min-h-screen bg-[#04060c] text-slate-100">
          <CustomCursor />
          <CyberBackground />
          <Navbar />
          <main id="main-content" className="relative z-10">
            <HeroSection />
            <AboutSection />
            <EducationSection />
            <SkillsSection />
            <ExperienceSection />
            <AchievementsSection />
            <ContactSection />
          </main>
          <Footer />
        </div>
      </SmoothScrollProvider>
    </MotionConfig>
  );
}

export default App;
