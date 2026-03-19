import { Briefcase, Boxes, Wrench } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionShell } from "@/components/section-shell";
import { aboutContent } from "@/lib/data";

const cardIcons = {
  approach: Wrench,
  builds: Boxes,
  "next-role": Briefcase
};

export function AboutSection() {
  const [primaryCard, ...secondaryCards] = aboutContent.cards;

  return (
    <SectionShell
      id="about"
      label="About"
      title={aboutContent.title}
      description={aboutContent.description}
    >
      <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <Reveal>
          <div className="glass-card h-full p-6 md:p-7">
            <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-muted text-primary">
              <Wrench size={20} />
            </div>
            <h3 className="text-lg font-semibold text-foreground">{primaryCard.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">{primaryCard.detail}</p>
          </div>
        </Reveal>

        <div className="grid gap-6">
          {secondaryCards.map((card, index) => {
            const Icon = cardIcons[card.id as keyof typeof cardIcons];
            return (
              <Reveal key={card.title} delay={index * 0.06}>
                <div className="glass-card p-6 md:p-7">
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-muted text-primary">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">{card.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">{card.detail}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </SectionShell>
  );
}

