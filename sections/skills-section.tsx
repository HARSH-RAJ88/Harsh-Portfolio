import { SkillsOrbit } from "@/components/skills-orbit";
import { Reveal } from "@/components/reveal";
import { SectionShell } from "@/components/section-shell";
import { skillCategories } from "@/lib/data";

const focusAreas = [
  {
    title: "AI workflows",
    detail: "LangChain, LLMs, RAG, vector databases, and multi-agent flows shaped by AI Samajh and Healthcare AI."
  },
  {
    title: "Backend work",
    detail: "FastAPI, Flask, REST APIs, API integration, and PostgreSQL-backed services across projects and internship work."
  },
  {
    title: "Deployment tools",
    detail: "Docker, Vercel, Git, and basic cloud usage across GCP and AWS."
  }
];

export function SkillsSection() {
  return (
    <SectionShell
      id="skills"
      label="Skills"
      title="Tools I use across projects and coursework"
      description="A resume-backed view of the languages, frameworks, databases, and tools I work with most often."
    >
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <Reveal>
          <div className="surface-card p-6">
            <SkillsOrbit />
          </div>
        </Reveal>

        <div className="space-y-5">
          <Reveal>
            <div className="glass-card p-5">
              <h3 className="mb-4 text-base font-semibold text-foreground">Current Focus</h3>
              <div className="space-y-4">
                {focusAreas.map((area) => (
                  <div key={area.title} className="rounded-2xl border border-border bg-muted p-4">
                    <h4 className="text-sm font-semibold text-foreground">{area.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{area.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="grid gap-4 md:grid-cols-2">
            {skillCategories.map((category, index) => (
              <Reveal key={category.name} delay={index * 0.05}>
                <div className="glass-card h-full p-5">
                  <h3 className="mb-4 text-base font-semibold text-foreground">{category.name}</h3>
                  <div className="flex flex-wrap gap-2">
                    {category.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium text-muted-foreground"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
