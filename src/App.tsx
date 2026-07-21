import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { HeroSection } from "./components/sections/HeroSection";
import { ResumeSection } from "./components/sections/ResumeSection";
import { ProjectsSection } from "./components/sections/ProjectsSection";
import { ContactSection } from "./components/sections/ContactSection";
import { ScrollToTop } from "./components/common/ScrollToTop";
import { useScrollSpy } from "./hooks/useScrollSpy";

export default function App() {
  const sectionIds = ["hero", "resume", "projects", "contact"];
  const activeSection = useScrollSpy(sectionIds);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Navbar activeSection={activeSection} />
      <main id="main-content">
        <HeroSection />
        <ResumeSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
