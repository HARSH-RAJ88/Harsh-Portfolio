"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { motionTokens } from "@/lib/motion";

export function PageLoad() {
  const [ready, setReady] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const isProduction = process.env.NODE_ENV === "production";

  useEffect(() => {
    if (!isProduction) return;

    const timer = setTimeout(() => setReady(true), 1100);
    return () => clearTimeout(timer);
  }, [isProduction]);

  // Avoid full-screen flash during local dev where Fast Refresh remounts frequently.
  if (!isProduction || prefersReducedMotion) return null;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: ready ? 0 : 1 }}
      transition={{ duration: 0.6, ease: motionTokens.ease.soft }}
      className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center bg-background"
      style={{ visibility: ready ? "hidden" : "visible" }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: motionTokens.ease.smooth }}
        className="flex flex-col items-center gap-4"
      >
        <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-primary to-accent shadow-[var(--shadow-strong)]" />
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Harsh Raj</p>
      </motion.div>
    </motion.div>
  );
}
