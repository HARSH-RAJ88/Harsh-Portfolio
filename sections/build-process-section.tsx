import { Reveal } from "@/components/reveal";
import { SectionShell } from "@/components/section-shell";
import { buildSteps } from "@/lib/data";

export function BuildProcessSection() {
  return (
    <SectionShell
      id="ai-systems"
      label="How I Build"
      title="A practical workflow I use across projects"
      description="The process usually starts with the workflow problem, then moves through backend structure, AI components, and a usable interface."
    >
      <div className="grid gap-4 md:grid-cols-2">
        {buildSteps.map((step, index) => (
          <Reveal key={step.title} delay={index * 0.05}>
            <div className="glass-card h-full p-5">
              <h3 className="text-base font-semibold text-foreground">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
              <p className="mt-4 rounded-lg border border-border bg-muted px-3 py-2 text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">
                Output: {step.output}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
