"use client";

import { motion, useReducedMotion } from "framer-motion";

const blobs = [
  "bg-indigo-500/30 dark:bg-indigo-500/35",
  "bg-sky-400/25 dark:bg-cyan-400/25",
  "bg-violet-500/25 dark:bg-violet-500/30"
];

export function AnimatedBackground() {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0" style={{ background: "var(--hero-gradient)" }} />
        <div
          className="absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, rgba(99, 102, 241, 0.18), transparent 45%), radial-gradient(circle at 78% 70%, rgba(14, 165, 233, 0.18), transparent 46%)"
          }}
        />
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0" style={{ background: "var(--hero-gradient)" }} />
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(99, 102, 241, 0.18), transparent 45%), radial-gradient(circle at 78% 70%, rgba(14, 165, 233, 0.18), transparent 46%)"
        }}
      />
      {blobs.map((blob, index) => (
        <motion.div
          key={blob}
          className={`absolute h-72 w-72 rounded-full blur-3xl ${blob}`}
          style={{
            top: index === 0 ? "12%" : index === 1 ? "58%" : "34%",
            left: index === 0 ? "5%" : index === 1 ? "70%" : "40%"
          }}
          animate={{
            x: [0, 20, -15, 0],
            y: [0, -28, 18, 0],
            scale: [1, 1.1, 0.95, 1]
          }}
          transition={{
            duration: 12 + index * 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
}
