"use client";

import { motion } from "framer-motion";
import { useI18n } from "@/i18n/I18nContext";
import { SectionHeader } from "@/components/common/SectionHeader";
import { projects } from "@/data/projects";

export function About() {
  const { dict } = useI18n();
  const t = dict.about;
  const onlineCount = projects.filter((p) => p.status === "En ligne").length;

  return (
    <section id="about" className="relative scroll-mt-24 pb-24 lg:pb-32">
      <SectionHeader id="about" index="01" />

      <div className="mx-auto grid max-w-6xl gap-14 px-6 md:px-10 lg:grid-cols-12 lg:gap-16">
        <div className="space-y-6 lg:col-span-7">
          {t.description.map((paragraph: string, i: number) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className={
                i === 0
                  ? "text-xl leading-relaxed text-pearl md:text-2xl"
                  : "text-base leading-relaxed text-mist md:text-lg"
              }
            >
              {paragraph}
            </motion.p>
          ))}
        </div>

        <aside className="space-y-10 lg:col-span-5">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 border-y border-white/[0.07] py-8">
            <div>
              <dd className="font-display text-5xl font-semibold text-pearl">
                {projects.length}
              </dd>
              <dt className="mt-2 text-sm text-mist">{t.projectsLabel}</dt>
            </div>
            <div>
              <dd className="font-display text-5xl font-semibold text-gold">{onlineCount}</dd>
              <dt className="mt-2 text-sm text-mist">{t.onlineLabel}</dt>
            </div>
            <div className="col-span-2">
              <dt className="eyebrow !text-dim">{t.education}</dt>
              <dd className="mt-2 text-pearl">{t.educationValue}</dd>
              <dd className="text-sm text-mist">{t.schoolValue}</dd>
            </div>
          </dl>

          <blockquote className="border-l border-gold/60 pl-5">
            <p className="eyebrow mb-3">{t.philosophy}</p>
            <p className="text-base leading-relaxed text-pearl">{t.philosophyDesc}</p>
          </blockquote>

          <div>
            <p className="eyebrow mb-3 !text-dim">{t.interestsLabel}</p>
            <p className="text-sm leading-relaxed text-mist">{t.interests.join(" · ")}</p>
          </div>
        </aside>
      </div>
    </section>
  );
}