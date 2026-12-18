"use client";

import { motion } from "framer-motion";
import { useI18n } from "@/i18n/I18nContext";
import { SectionHeader } from "@/components/common/SectionHeader";

export function Experience() {
  const { dict } = useI18n();
  const t = dict;

  return (
    <section id="experience" className="relative pb-24 lg:pb-32 scroll-mt-24">
      <SectionHeader id="experience" index="04" />
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="relative grid-cols-2 gap-12 md:grid-cols-1">
          {/* Timeline vertical line */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-white/10 via-white/5 to-transparent opacity-60">
            <div
              className="absolute -left-1/2 -top-1/2 w-10 h-10 rounded-full bg-gradient-to-br from-gold to-violet flex items-center justify-center text-[9px] font-black text-gold mb-4"
            >
              {t.experience.timeline[0].year}
            </div>
          </div>

          {/* Timeline entries */}
          {t.experience.timeline.map((entry, i) => (
            <motion.div
              key={entry.year}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              className="flex items-start gap-4"
            >
              {/* Year badge */}
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-gold to-violet flex items-center justify-center text-[9px] font-black text-void">
                {entry.year}
              </div>
              <div className="w-px h-14 bg-gradient-to-b from-white/15 via-white/5 to-transparent ml-4" />

              {/* Content */}
              <div className="w-full">
                <h4 className="text-lg font-display font-bold text-pearl">{entry.title}</h4>
                <p className="text-sm text-mist mt-1">{entry.role}</p>
                <div className="mt-3 space-y-2 text-dim text-sm">
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-dim"
                  >
                    {entry.description}
                  </motion.p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
