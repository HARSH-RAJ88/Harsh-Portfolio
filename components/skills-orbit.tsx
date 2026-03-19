import type { CSSProperties } from "react";
import { skillCategories } from "@/lib/data";

const orbitItems = skillCategories.flatMap((category) => category.items).slice(0, 12);

export function SkillsOrbit() {
  return (
    <div className="relative mx-auto flex h-[320px] w-[320px] items-center justify-center">
      <div className="absolute inset-0 rounded-full border border-border/40" />
      <div className="absolute inset-[18%] rounded-full border border-border/30" />
      <div className="absolute inset-[34%] rounded-full border border-border/25" />

      <div className="absolute flex h-28 w-28 items-center justify-center rounded-full bg-card shadow-[var(--shadow-strong)]">
        <span className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">AI Stack</span>
      </div>

      {orbitItems.map((item, index) => {
        const angle = (index / orbitItems.length) * 360;
        const ring = index % 3;
        const radius = ring === 0 ? 140 : ring === 1 ? 110 : 80;
        return (
          <div
            key={item}
            className="orbit-item"
            style={
              {
                "--radius": `${radius}px`,
                "--start": `${angle}deg`,
                "--delay": `${index * 0.25}s`
              } as CSSProperties
            }
          >
            <span className="orbit-chip">{item}</span>
          </div>
        );
      })}
    </div>
  );
}
