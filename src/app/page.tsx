import { Navigation } from "@/components/sections/navigation";
import { HeroSection } from "@/components/sections/hero-section";
import { CapabilitiesSection } from "@/components/sections/capabilities-section";
import { TechnicalSkillsSection } from "@/components/sections/technical-skills-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { ApproachSection } from "@/components/sections/approach-section";
import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <>
      <Navigation />

      <main id="main">
        <HeroSection />
        <ProjectsSection />
        <TechnicalSkillsSection />
        <div aria-hidden="true" className="site-container border-t border-white/10" />
        <CapabilitiesSection />
        <div aria-hidden="true" className="site-container border-t border-white/10" />
        <ExperienceSection />
        <ApproachSection />
        <AboutSection />
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}
