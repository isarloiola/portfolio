import { SectionRail } from "@/components/layout/SectionRail";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { LabSection } from "@/components/sections/LabSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { TerminalSection } from "@/components/sections/TerminalSection";

export default function HomePage() {
  return (
    <>
      <SectionRail />
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <TerminalSection />
      <ExperienceSection />
      <LabSection />
      <ServicesSection />
      <ContactSection />
    </>
  );
}
