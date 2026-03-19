"use client";

import { MoonStar, SunMedium } from "lucide-react";
import { useEffect, useState } from "react";
import { useTheme } from "@/components/theme-provider";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setMounted(true), []);

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card text-foreground transition hover:-translate-y-0.5 hover:shadow-md"
      aria-label="Toggle dark mode"
      title="Toggle dark mode"
    >
      {mounted ? (theme === "dark" ? <SunMedium size={18} /> : <MoonStar size={18} />) : <span className="h-4 w-4" />}
    </button>
  );
}


