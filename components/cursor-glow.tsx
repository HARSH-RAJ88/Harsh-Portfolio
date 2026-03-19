"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

export function CursorGlow() {
  const glowRef = useRef<HTMLDivElement | null>(null);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const raf = useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setEnabled(window.matchMedia("(pointer: fine)").matches);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || !enabled) return;

    const handleMove = (event: MouseEvent) => {
      target.current = { x: event.clientX, y: event.clientY };
    };

    const handleHover = (event: MouseEvent) => {
      const element = (event.target as HTMLElement | null)?.closest?.("[data-glow]");
      if (glowRef.current) {
        glowRef.current.style.opacity = element ? "0.9" : "0.45";
        glowRef.current.style.filter = element ? "blur(36px)" : "blur(48px)";
        glowRef.current.style.background = element
          ? "radial-gradient(circle, rgba(99, 102, 241, 0.55), rgba(168, 85, 247, 0.25), transparent 70%)"
          : "radial-gradient(circle, rgba(99, 102, 241, 0.38), rgba(56, 189, 248, 0.2), transparent 70%)";
      }
    };

    const tick = () => {
      current.current.x += (target.current.x - current.current.x) * 0.08;
      current.current.y += (target.current.y - current.current.y) * 0.08;
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${current.current.x - 160}px, ${current.current.y - 160}px, 0)`;
      }
      raf.current = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseover", handleHover);
    raf.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseover", handleHover);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [enabled, prefersReducedMotion]);

  if (prefersReducedMotion || !enabled) return null;

  return (
    <div
      ref={glowRef}
      className="pointer-events-none fixed left-0 top-0 z-40 h-80 w-80 rounded-full opacity-45 blur-3xl transition-opacity duration-300"
      style={{
        background: "radial-gradient(circle, rgba(99, 102, 241, 0.38), rgba(56, 189, 248, 0.2), transparent 70%)"
      }}
    />
  );
}
