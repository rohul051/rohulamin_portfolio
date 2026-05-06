import ParticleBackground from '@/app/components/ParticleBackground';
import Navbar from '@/app/components/Navbar';
import HeroSection from '@/app/components/HeroSection';
import AboutSection from '@/app/components/AboutSection';
import SkillsSection from '@/app/components/SkillsSection';
import ProjectsSection from '@/app/components/ProjectsSection';
import EducationSection from '@/app/components/EducationSection';
import ContactSection from '@/app/components/ContactSection';
import Footer from '@/app/components/Footer';

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#0a0e1a] overflow-x-hidden">
      {/* Noise texture */}
      <div className="noise" />

      {/* Animated particle canvas */}
      <ParticleBackground />

      {/* Navigation */}
      <Navbar />

      {/* Page sections */}
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <EducationSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
