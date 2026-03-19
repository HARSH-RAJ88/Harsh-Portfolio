"use client";

import { motion, useReducedMotion } from "framer-motion";
import { motionTokens } from "@/lib/motion";
import { cn } from "@/lib/utils";

type AnimatedTextProps = {
  text: string;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
  variant?: "words" | "chars";
  delay?: number;
};

export function AnimatedText({
  text,
  className,
  as = "span",
  variant = "words",
  delay = 0
}: AnimatedTextProps) {
  const prefersReducedMotion = useReducedMotion();
  const Component = motion[as as "span"] || motion.span;

  if (prefersReducedMotion) {
    return <Component className={className}>{text}</Component>;
  }

  const items = variant === "chars" ? text.split("") : text.split(" ");
  const stagger = variant === "chars" ? motionTokens.stagger.text : motionTokens.stagger.words;

  return (
    <Component
      className={cn("inline-flex flex-wrap", className)}
      initial="hidden"
      animate="show"
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: stagger,
            delayChildren: delay
          }
        }
      }}
    >
      {items.map((item, index) => (
        <motion.span
          key={`${item}-${index}`}
          className="relative inline-flex overflow-hidden"
          variants={{
            hidden: { opacity: 0, y: 18, filter: "blur(6px)" },
            show: {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              transition: { duration: motionTokens.duration.base, ease: motionTokens.ease.smooth }
            }
          }}
        >
          <span className="relative">
            {item}
            {variant === "words" ? "\u00A0" : ""}
          </span>
        </motion.span>
      ))}
    </Component>
  );
}
