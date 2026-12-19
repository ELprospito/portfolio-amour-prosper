"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

/** Un motif en traits par projet : chacun a sa propre identité visuelle. */
const motifs: Record<string, string[]> = {
  // Courbes de niveau d'un littoral + repère de mesure
  chronos: [
    "M10 170 C45 140 70 185 110 155 S175 120 230 145",
    "M10 150 C45 120 70 165 110 135 S175 100 230 125",
    "M10 130 C45 100 70 145 110 115 S175 80 230 105",
    "M10 110 C45 80 70 125 110 95 S175 60 230 85",
    "M30 210 V190 M210 210 V190 M30 200 H210",
  ],
  // Boucle de relance autour d'une carte de paiement
  recoverflow: [
    "M60 120 a60 60 0 0 1 108 -36",
    "M168 84 l-4 -22 M168 84 l-22 4",
    "M180 120 a60 60 0 0 1 -108 36",
    "M72 156 l4 22 M72 156 l22 -4",
    "M102 100 h36 a6 6 0 0 1 6 6 v28 a6 6 0 0 1 -6 6 h-36 a6 6 0 0 1 -6 -6 v-28 a6 6 0 0 1 6 -6 z",
    "M96 116 h48",
  ],
  // Document avec score de compatibilité
  cvgen: [
    "M78 36 H146 L182 72 V204 a8 8 0 0 1 -8 8 H78 a8 8 0 0 1 -8 -8 V44 a8 8 0 0 1 8 -8 z",
    "M146 36 V72 H182",
    "M88 100 h60 M88 122 h76 M88 144 h50",
    "M148 176 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0",
    "M161 176 l8 8 l16 -18",
  ],
  // Cadre vertical 9:16 + timeline de montage
  "cvgen-video": [
    "M92 24 h56 a10 10 0 0 1 10 10 v108 a10 10 0 0 1 -10 10 H92 a10 10 0 0 1 -10 -10 V34 a10 10 0 0 1 10 -10 z",
    "M110 64 L136 88 L110 112 z",
    "M40 190 H200",
    "M40 182 v16 M80 182 v16 M130 182 v16 M170 182 v16 M200 182 v16",
    "M104 172 v36",
  ],
  // Parcours d'un prospect avec une fuite
  leadproof: [
    "M30 60 L90 100 L150 100 L210 160",
    "M24 60 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0",
    "M84 100 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0",
    "M144 100 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0",
    "M204 160 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0",
    "M150 106 V190",
    "M144 196 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0",
  ],
};

export function ProjectMotif({ id }: { id: string }) {
  const paths = motifs[id] ?? [];
  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-full max-h-[260px] w-full"
    >
      {paths.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: i * 0.12, ease: "easeInOut" }}
        />
      ))}
    </svg>
  );
}

/** Panneau qui s'incline légèrement en 3D selon la souris (desktop uniquement). */
export function TiltPanel({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [7, -7]), {
    stiffness: 160,
    damping: 18,
  });
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-9, 9]), {
    stiffness: 160,
    damping: 18,
  });

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };

  const reset = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10 bg-carbon/60 text-gold transition-colors duration-300 hover:border-gold/40"
    >
      <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-60" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(212,175,55,0.10),transparent_65%)]"
      />
      <div className="relative grid h-full place-items-center p-8">{children}</div>
    </motion.div>
  );
}