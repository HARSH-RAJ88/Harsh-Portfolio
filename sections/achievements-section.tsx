import { Award, BadgeCheck, Trophy } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionShell } from "@/components/section-shell";
import { achievements } from "@/lib/data";

const icons = [Award, Trophy, BadgeCheck];

export function AchievementsSection() {
  return (
    <SectionShell
      id="achievements"
      label="Achievements"
      title="Certificates and project highlights"
      description="A few resume-backed signals from my projects, internship work, and learning path."
    >
      <div className="grid gap-4 md:grid-cols-3">
        {achievements.map((achievement, index) => {
          const Icon = icons[index] ?? Award;
          return (
            <Reveal key={achievement.title} delay={index * 0.07}>
              <div className="glass-card h-full p-5">
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-muted text-primary">
                  <Icon size={18} />
                </div>
                <h3 className="text-base font-semibold text-foreground">{achievement.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{achievement.detail}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </SectionShell>
  );
}
