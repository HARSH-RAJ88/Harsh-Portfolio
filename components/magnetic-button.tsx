"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { ElementType, forwardRef, useRef } from "react";
import { motionTokens } from "@/lib/motion";
import { cn } from "@/lib/utils";

type MagneticButtonProps = {
  as?: ElementType;
  className?: string;
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  download?: boolean;
  target?: string;
  rel?: string;
  "aria-label"?: string;
};

export const MagneticButton = forwardRef<HTMLElement, MagneticButtonProps>(function MagneticButton(
  { as, className, children, ...props },
  ref
) {
  const Component = (as || "a") as ElementType;
  const localRef = useRef<HTMLElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, motionTokens.spring.magnetic);
  const springY = useSpring(y, motionTokens.spring.magnetic);

  const handleMove = (event: React.MouseEvent<HTMLElement>) => {
    const target = localRef.current;
    if (!target) return;
    const rect = target.getBoundingClientRect();
    const deltaX = event.clientX - (rect.left + rect.width / 2);
    const deltaY = event.clientY - (rect.top + rect.height / 2);
    x.set(deltaX * 0.15);
    y.set(deltaY * 0.15);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={(node) => {
        localRef.current = node as HTMLElement;
        if (typeof ref === "function") ref(node as HTMLElement);
        else if (ref) (ref as React.MutableRefObject<HTMLElement | null>).current = node as HTMLElement;
      }}
      style={{ x: springX, y: springY }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      transition={motionTokens.spring.gentle}
      className="inline-flex"
      data-glow
    >
      <Component className={cn(className)} {...props}>
        {children}
      </Component>
    </motion.div>
  );
});
