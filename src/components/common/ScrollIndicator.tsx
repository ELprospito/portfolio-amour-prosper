"use client";

import { motion } from "framer-motion";
import { useI18n } from "@/i18n/I18nContext";

/**
 * Indicateur de défilement animé (bas du Hero).
 */
export function ScrollIndicator() {
  const { dict } = useI18n();

  return (
    <div className="flex flex-col items-center gap-3 mt-16 pointer-events-none" aria-hidden="true">
      <span className="text-[10px] uppercase tracking-[0.3em] text-dim">
        {dict.hero.scrollHint}
      </span>
      <div className="w-6 h-10 rounded-full border border-white/20 flex items-start justify-center p-1.5">
        <motion.span
          className="w-1 h-2 rounded-full bg-gold shadow-[0_0_8px_rgba(201,165,95,0.9)]"
          animate={{ y: [0, 14, 0], opacity: [1, 0.2, 1] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        />
      </div>
    </div>
  );
}
