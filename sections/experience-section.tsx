"use client";

import { motion, useScroll } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "@/components/reveal";
import { SectionShell } from "@/components/section-shell";
import { TimelineItem } from "@/components/timeline-item";
import { experience } from "@/lib/data";

export function ExperienceSection() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start 0.8", "end 0.2"] });

  return (
    <SectionShell
      id="experience"
      label="Experience"
      title="Backend AI Developer Intern at PayZoll"
      description={experience.summary}
    >
      <div ref={sectionRef} className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Reveal>
          <div className="glass-card relative overflow-hidden p-6 md:p-7">
            <motion.div className="absolute left-[5px] top-6 h-[calc(100%-48px)] w-px bg-border">
              <motion.div
                className="h-full w-px bg-gradient-to-b from-primary via-accent to-accent-2"
                style={{ scaleY: scrollYProgress, transformOrigin: "top" }}
              />
            </motion.div>
            <TimelineItem
              title={experience.role}
              subtitle={`${experience.company} | ${experience.location}`}
              duration={experience.duration}
              details={experience.impact}
            />
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="glass-card p-6">
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Technologies Used
            </h3>
            <div className="flex flex-wrap gap-2">
              {experience.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium text-muted-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </SectionShell>
  );
}
