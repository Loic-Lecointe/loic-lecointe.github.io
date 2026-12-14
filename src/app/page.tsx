import { AboutSection } from "@/components/home/about-section";
import { AuditStorySection } from "@/components/home/audit-story-section";
import { ContactSection } from "@/components/home/contact-section";
import { ExperienceSection } from "@/components/home/experience-section";
import { HeroSection } from "@/components/home/hero-section";
import { ProjectsSection } from "@/components/home/projects-section";
import { SkillsSection } from "@/components/home/skills-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ExperienceSection />
      <AuditStorySection />
      <ProjectsSection />
      <SkillsSection />
      <AboutSection />
      <ContactSection />
    </>
  );
}
