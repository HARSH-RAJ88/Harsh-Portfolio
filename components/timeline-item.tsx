type TimelineItemProps = {
  title: string;
  subtitle: string;
  duration: string;
  details: string[];
  side?: "left" | "right";
};

import { motion } from "framer-motion";
import { motionTokens } from "@/lib/motion";

export function TimelineItem({ title, subtitle, duration, details, side = "left" }: TimelineItemProps) {
  const isLeft = side === "left";
  return (
    <motion.article
      className={`relative pl-8 ${isLeft ? "" : "lg:pl-0 lg:pr-8"}`}
      initial={{ opacity: 0, x: isLeft ? -24 : 24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: motionTokens.duration.base, ease: motionTokens.ease.smooth }}
    >
      <motion.div
        className="absolute left-0 top-1.5 h-3 w-3 rounded-full bg-primary"
        initial={{ scale: 0.8, opacity: 0.5 }}
        whileInView={{ scale: 1, opacity: 1 }}
        transition={motionTokens.spring.floaty}
      />
      <div className="absolute bottom-0 left-[5px] top-5 w-px bg-border" />

      <div className="space-y-3 pb-8">
        <div className="flex flex-col gap-1 md:flex-row md:items-center md:justify-between">
          <h3 className="text-xl font-semibold text-foreground">{title}</h3>
          <span className="text-sm font-medium text-muted-foreground">{duration}</span>
        </div>
        <p className="text-sm font-medium uppercase tracking-[0.14em] text-muted-foreground">{subtitle}</p>
        <ul className="space-y-2">
          {details.map((detail) => (
            <li key={detail} className="flex items-start gap-2 text-sm text-muted-foreground md:text-base">
              <span className="mt-[7px] h-1.5 w-1.5 rounded-full bg-primary" />
              <span>{detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}


