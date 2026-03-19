"use client";

import { ReactNode, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";
import { motionTokens } from "@/lib/motion";

type SectionShellProps = {
  id: string;
  label: string;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
};

export function SectionShell({ id, label, title, description, children, className }: SectionShellProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.2"] });
  const parallax = useTransform(scrollYProgress, [0, 1], [24, -24]);
  return (
    <section id={id} className={cn("scroll-mt-20 px-4 py-16 sm:px-6 lg:px-8", className)}>
      <div ref={ref} className="mx-auto w-full max-w-6xl">
        <motion.div
          className="pointer-events-none mb-6 h-6 w-full"
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: motionTokens.duration.base, ease: motionTokens.ease.soft }}
          style={{
            transformOrigin: "left",
            background: "linear-gradient(90deg, transparent, rgba(99, 102, 241, 0.25), transparent)"
          }}
        />
        <motion.div
          className="mb-8 max-w-3xl space-y-3"
          style={{ y: parallax }}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: motionTokens.duration.base, ease: motionTokens.ease.smooth }}
        >
          <p className="section-subtitle">{label}</p>
          <h2 className="section-heading">{title}</h2>
          {description ? <p className="text-base text-muted-foreground md:text-lg">{description}</p> : null}
        </motion.div>
        <div className="section-divider mb-10" />
        {children}
      </div>
    </section>
  );
}


