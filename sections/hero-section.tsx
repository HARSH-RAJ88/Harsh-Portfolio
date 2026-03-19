import { ArrowRight, Download, Mail, Sparkles } from "lucide-react";
import { AnimatedText } from "@/components/animated-text";
import { HeroVisual } from "@/components/hero-visual";
import { MagneticButton } from "@/components/magnetic-button";
import { Reveal } from "@/components/reveal";
import { heroContent } from "@/lib/data";

export function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden px-4 pb-16 pt-14 sm:px-6 lg:px-8">
      <HeroVisual />
      <div className="mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <Reveal className="space-y-8" once={false}>
          <div className="pill">
            <Sparkles size={14} className="text-primary" />
            {heroContent.badge}
          </div>

          <div className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">Harsh Raj</p>
            <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              <AnimatedText text={heroContent.headlinePrimary} className="block" variant="words" />
              <span className="gradient-text block">
                <AnimatedText text={heroContent.headlineAccent} variant="words" delay={0.18} />
              </span>
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              {heroContent.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <MagneticButton href="#projects" className="button-primary">
              View Projects
              <ArrowRight size={16} />
            </MagneticButton>
            <MagneticButton href="#contact" className="button-secondary">
              Contact Me
              <Mail size={16} />
            </MagneticButton>
            <MagneticButton href="/resume.pdf" download className="button-secondary">
              Resume Download
              <Download size={16} />
            </MagneticButton>
          </div>
        </Reveal>

        <Reveal delay={0.12} className="flex h-full items-center justify-center" once={false}>
          <div className="surface-card w-full max-w-md p-6">
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">Current Snapshot</h2>
            <div className="space-y-4">
              {heroContent.snapshot.map((item) => (
                <div key={item.label} className="rounded-xl border border-border bg-muted p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">{item.label}</p>
                  <p className="mt-1 text-sm font-medium text-foreground">{item.value}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

