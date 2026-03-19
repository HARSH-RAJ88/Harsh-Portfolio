"use client";

import dynamic from "next/dynamic";

const HeroCanvas = dynamic(() => import("./hero-canvas").then((mod) => mod.HeroCanvas), {
  ssr: false
});

export function HeroVisual() {
  return <HeroCanvas />;
}
