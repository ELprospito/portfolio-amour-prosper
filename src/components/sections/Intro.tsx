"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useI18n } from "@/i18n/I18nContext";

interface IntroProps {
  t: ReturnType<typeof useI18n>["dict"];
  onFinish: () => void;
}

/**
 * Écran d'introduction immersif : chargement élégant
 * puis transition vers la page principale.
 */
export function Intro({ t, onFinish }: IntroProps) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const timer = useRef<number | null>(null);

  // Simulation de chargement 0→100 en ~1.6s
  useEffect(() => {
    const duration = 1600;
    const start = performance.now();
    let raf: number;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      setProgress(p);
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        timer.current = window.setTimeout(() => setExiting(true), 250);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Transition vers la page principale après le masque qui se resserre
  useEffect(() => {
    if (exiting) {
      const t = window.setTimeout(onFinish, 800);
      return () => clearTimeout(t);
    }
  }, [exiting, onFinish]);

  // Bloque le scroll pendant l'intro
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-[100] bg-void flex flex-col items-center justify-center"
      aria-hidden={!exiting}
    >
      {/* Décor radial qui s'agrandit */}
      <motion.div
        initial={{ scale: 1, opacity: 0.6 }}
        animate={{ scale: 1.6, opacity: exiting ? 0 : 0.6 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute inset-0 -z-1 bg-gradient-to-br from-violet/15 via-transparent to-gold/10 blur-[200px] rounded-full"
      />

      <div className="relative z-10 flex flex-col items-center gap-6">
        <div className="w-24 h-24 rounded-2xl border border-white/10 bg-carbon/80 glass flex items-center justify-center shadow-[0_0_40px_rgba(201,165,95,0.25)]">
          <span className="text-3xl">✦</span>
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-4xl md:text-6xl font-display font-black text-pearl tracking-tighter"
        >
          {t.intro.name}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-xl text-mist font-medium tracking-wider uppercase letter-spacing-widest"
        >
          {t.intro.tagline}
        </motion.div>

        {/* Barre de progression */}
        <div className="mt-10 w-64 h-1 bg-white/5 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress * 100}%` }}
            transition={{ duration: 1.6, ease: "easeOut" }}
            className="h-full bg-gradient-to-r from-gold to-violet shadow-[0_0_15px_rgba(201,165,95,0.6)]"
          />
        </div>
      </div>

      {/* Masque de transition qui se resserre vers le centre */}
      <motion.div
        className="fixed inset-0 bg-void pointer-events-none"
        style={{
          clipPath: `circle(${progress * 600 + 100}% at 50% 50%)`,
        }}
        animate={{ opacity: exiting ? 0 : 1 }}
        transition={{ duration: 0.8 }}
      />
    </div>
  );
}
