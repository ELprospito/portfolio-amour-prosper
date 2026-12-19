"use client";

import { motion } from "framer-motion";
import { useI18n } from "@/i18n/I18nContext";

type SectionId = "about" | "skills" | "projects" | "experience" | "lab" | "contact";

interface SectionHeaderProps {
  id: SectionId;
  index: string;
}

/** En-tête de section : index, filet doré, titre, sous-titre. Gère son propre conteneur. */
export function SectionHeader({ id, index }: SectionHeaderProps) {
  const { dict } = useI18n();
  const entry = dict[id];

  return (
    <div className="mx-auto mb-12 w-full max-w-6xl px-6 md:mb-16 md:px-10">
      <div className="mb-6 flex items-center gap-4" aria-hidden="true">
        <span className="eyebrow">{index}</span>
        <span className="h-px w-12 bg-gold/60" />
      </div>
      <motion.h2
        id={`${id}-heading`}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="font-display text-4xl font-semibold tracking-tight text-pearl md:text-5xl"
      >
        {entry.title}
      </motion.h2>
      {entry.subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.08, ease: "easeOut" }}
          className="mt-4 max-w-2xl text-base leading-relaxed text-mist md:text-lg"
        >
          {entry.subtitle}
        </motion.p>
      )}
    </div>
  );
}