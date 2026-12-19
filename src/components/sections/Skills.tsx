"use client";

import { motion } from "framer-motion";
import { useI18n } from "@/i18n/I18nContext";
import { SectionHeader } from "@/components/common/SectionHeader";
import { skillGroups } from "@/data/skills";

export function Skills() {
  const { dict, locale } = useI18n();

  return (
    <section id="skills" className="relative scroll-mt-24 pb-24 lg:pb-32">
      <SectionHeader id="skills" index="02" />

      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <p className="mb-12 max-w-2xl text-sm leading-relaxed text-dim">
          {dict.skills.note}
        </p>

        <div className="grid gap-12 md:grid-cols-3">
          {skillGroups.map((group, g) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: g * 0.08, ease: "easeOut" }}
            >
              <h3 className="eyebrow mb-6">{group.title[locale]}</h3>
              <ul className="divide-y divide-white/[0.07] border-y border-white/[0.07]">
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-baseline justify-between gap-4 py-3"
                  >
                    <span className="text-[15px] text-pearl">{item.name}</span>
                    <span className="text-right text-xs text-dim">
                      {item.projects.join(" · ")}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}