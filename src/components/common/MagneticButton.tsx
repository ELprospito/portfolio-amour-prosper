"use client";

import * as React from "react";
import { motion, useMotionValue, useSpring, type HTMLMotionProps } from "framer-motion";

interface MagneticButtonProps extends Omit<HTMLMotionProps<"button">, "ref"> {
  children: React.ReactNode;
  strength?: number;
}

/**
 * Bouton à effet magnétique : attiré subtilement par le curseur (desktop).
 */
export function MagneticButton({
  children,
  className,
  strength = 0.4,
  ...props
}: MagneticButtonProps) {
  const ref = React.useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const xSpring = useSpring(x, { stiffness: 180, damping: 22, mass: 0.3 });
  const ySpring = useSpring(y, { stiffness: 180, damping: 22, mass: 0.3 });

  const handleMouseMove = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (!ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    x.set((event.clientX - (left + width / 2)) * strength);
    y.set((event.clientY - (top + height / 2)) * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      className={[
        "inline-flex items-center justify-center gap-2 rounded-xl border border-white/10",
        "bg-carbon/60 backdrop-blur-sm px-6 py-3 text-sm font-medium text-pearl",
        "transition-colors hover:bg-carbon/80 hover:border-violet-soft/50",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-soft select-none",
        className ?? "",
      ]
        .filter(Boolean)
        .join(" ")}
      style={{ x: xSpring, y: ySpring }}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      {...props}
    >
      {children}
    </motion.button>
  );
}
