"use client";

import { motion } from "framer-motion";
import { useI18n } from "@/i18n/I18nContext";

interface SectionHeaderProps {
  id: "about" | "skills" | "projects" | "experience" | "lab" | "contact";
  index: string;
}

/**
 * En-tête de section éditorial : index (01), grande barre, titre, sous-titre.
 */
export function SectionHeader({ id, index }: SectionHeaderProps) {
  const { dict } = useI18n();
  const titles: Record<string, { title: string; subtitle: string }> = {
    about: { title: dict.about.title, subtitle: dict.about.subtitle },
    skills: { title: dict.skills.title, subtitle: dict.skills.subtitle },
    projects: { title: dict.projects.title, subtitle: dict.projects.subtitle },
    experience: { title: dict.experience.title, subtitle: dict.experience.subtitle },
    lab: { title: dict.lab.title, subtitle: dict.lab.subtitle },
    contact: { title: dict.contact.title, subtitle: dict.contact.subtitle },
  };
  const entry = titles[id];

  return (
    <div className="mb-16 scroll-mt-28">
      <div className="mb-5 flex items-center gap-4">
        <span
          className="text-3xl font-display font-black text-violet-soft/70 tracking-tight"
          aria-hidden="true"
        >
          {index}
        </span>
        <div className="h-px flex-1 bg-gradient-to-r from-white/15 via-white/5 to-transparent" />
      </div>
      <motion.h2
        id={`${id}-heading`}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="text-4xl md:text-5xl font-display font-bold tracking-tight text-pearl"
      >
        {entry.title}
      </motion.h2>
      {entry.subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-4 text-lg text-mist max-w-2xl leading-relaxed"
        >
          {entry.subtitle}
        </motion.p>
      )}
    </div>
  );
}
