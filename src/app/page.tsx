import { SectionRail } from "@/components/layout/SectionRail";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { HokageShowcaseSection } from "@/components/sections/HokageShowcaseSection";
import { LabSection } from "@/components/sections/LabSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";

export default function HomePage() {
  return (
    <>
      <SectionRail />
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <HokageShowcaseSection />
      <ExperienceSection />
      <LabSection />
      <ServicesSection />
      <ContactSection />
    </>
  );
}
