"use client";

import { motion } from "framer-motion";
import { useI18n } from "@/i18n/I18nContext";
import { SectionHeader } from "@/components/common/SectionHeader";

export function Experience() {
  const { dict } = useI18n();

  return (
    <section id="experience" className="relative scroll-mt-24 pb-24 lg:pb-32">
      <SectionHeader id="experience" index="04" />

      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <ol className="border-b border-white/[0.08]">
          {dict.experience.timeline.map((entry, i) => (
            <motion.li
              key={entry.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: Math.min(i * 0.05, 0.2), ease: "easeOut" }}
              className="grid gap-x-12 gap-y-2 border-t border-white/[0.08] py-8 md:grid-cols-[12rem_1fr]"
            >
              <p className="font-mono text-sm text-gold">{entry.year}</p>
              <div>
                <h3 className="font-display text-xl font-semibold text-pearl">
                  {entry.title}
                </h3>
                <p className="mt-1 text-sm text-mist">{entry.role}</p>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-dim md:text-base">
                  {entry.description}
                </p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}