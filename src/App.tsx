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
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { TechMarquee } from './components/TechMarquee';
import { SceneControlProvider } from './context/SceneControlContext';
import { SmoothScrollProvider } from './context/SmoothScrollContext';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SceneControlProvider>
        <SmoothScrollProvider>
          <div className="relative min-h-screen bg-[#04060c] text-slate-100">
            <CustomCursor />
            <CyberBackground />
            <Navbar />
            <main id="main-content" className="relative z-10">
              <HeroSection />
              <TechMarquee />
              <AboutSection />
              <SkillsSection />
              <ProjectsSection />
              <ExperienceSection />
              <EducationSection />
              <AchievementsSection />
              <ContactSection />
            </main>
            <Footer />
          </div>
        </SmoothScrollProvider>
      </SceneControlProvider>
    </MotionConfig>
  );
}

export default App;
