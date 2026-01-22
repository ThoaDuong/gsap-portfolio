import ParticleBackground from "./components/ParticleBackground";
import HeroSection from "./components/HeroSection";
import SkillsSection from "./components/SkillsSection";
import TechnicalSkillsSection from "./components/TechnicalSkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import ExperienceSection from "./components/ExperienceSection";
import TestimonialsSection from "./components/TestimonialsSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#191b27]">
      {/* Particle Background */}
      <ParticleBackground />

      {/* Main Content */}
      <main className="relative z-10">
        <HeroSection />
        <SkillsSection />
        <TechnicalSkillsSection />
        {/* <ProjectsSection /> */}
        <ExperienceSection />
        {/* <TestimonialsSection /> */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
