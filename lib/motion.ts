export const motionTokens = {
  duration: {
    fast: 0.35,
    base: 0.55,
    slow: 0.9,
    hero: 1.1
  },
  ease: {
    smooth: [0.16, 1, 0.3, 1] as const,
    soft: [0.22, 0.61, 0.36, 1] as const,
    swift: [0.4, 0, 0.2, 1] as const
  },
  spring: {
    gentle: { type: "spring", stiffness: 120, damping: 18, mass: 0.8 },
    magnetic: { type: "spring", stiffness: 240, damping: 22, mass: 0.6 },
    floaty: { type: "spring", stiffness: 80, damping: 18, mass: 0.9 }
  },
  stagger: {
    text: 0.045,
    words: 0.08,
    list: 0.06
  }
};
