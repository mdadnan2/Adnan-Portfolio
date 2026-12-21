import type { Metadata } from "next";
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

const siteUrl = "https://www.mdadnan.site";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const profilePageSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${siteUrl}/`,
  mainEntity: { "@id": "https://www.mdadnan.site/#person" },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageSchema) }}
      />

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
