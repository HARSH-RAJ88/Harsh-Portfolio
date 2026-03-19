import { AnimatedBackground } from "@/components/animated-background";
import { CursorGlow } from "@/components/cursor-glow";
import { Navbar } from "@/components/navbar";
import { AboutSection } from "@/sections/about-section";
import { AchievementsSection } from "@/sections/achievements-section";
import { BuildProcessSection } from "@/sections/build-process-section";
import { ContactSection } from "@/sections/contact-section";
import { ExperienceSection } from "@/sections/experience-section";
import { FooterSection } from "@/sections/footer-section";
import { HeroSection } from "@/sections/hero-section";
import { ProjectsSection } from "@/sections/projects-section";
import { SkillsSection } from "@/sections/skills-section";

export default function HomePage() {
  return (
    <div className="relative isolate">
      <AnimatedBackground />
      <CursorGlow />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <BuildProcessSection />
        <SkillsSection />
        <AchievementsSection />
        <ContactSection />
      </main>
      <FooterSection />
    </div>
  );
}

