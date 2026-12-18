"use client";

import { motion } from "framer-motion";
import { useI18n } from "@/i18n/I18nContext";
import { SectionHeader } from "@/components/common/SectionHeader";
import { useRef } from "react";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

export function About() {
  const { dict } = useI18n();
  const t = dict;

  // Stats dérivées du contenu réel (aucun chiffre inventé)
  const projectCount: number = projects.length;
  const techCount: number = Object.keys(t.skills.items).length;
  const domainCount: number = Object.keys(t.skills.categories).length;

  const stats = [
    { value: String(projectCount), label: projectCount === 1 ? t.about.singleProject : t.about.multipleProjects },
    { value: String(techCount), label: t.about.technologies },
    { value: String(domainCount), label: t.about.domains },
  ];

  return (
    <section id="about" className="relative pb-24 lg:pb-32 scroll-mt-24">
      <SectionHeader id="about" index="01" />
      <div className="max-w-6xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* Texte éditorial */}
        <div>
          {t.about.description.map((p: string, i: number) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className="text-mist leading-relaxed text-lg mb-6"
            >
              {p}
            </motion.p>
          ))}
        </div>

        {/* Stats + philosophie */}
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                className="glass-strong rounded-xl p-6 border border-white/10 text-center"
              >
                <div className="text-4xl font-display font-bold text-gold">{s.value}</div>
                <div className="mt-2 text-sm text-mist">{s.label}</div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-2xl p-6 border border-white/10"
          >
            <h3 className="text-lg font-display font-semibold text-pearl mb-2">
              {t.about.philosophy}
            </h3>
            <p className="text-mist text-sm leading-relaxed">{t.about.philosophyDesc}</p>
          </motion.div>

          {/* Centres d'intérêt */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-2xl p-6 border border-white/10"
          >
            <h3 className="text-lg font-display font-semibold text-pearl mb-4">
              Centres d'intérêt
            </h3>
            <div className="flex flex-wrap gap-2">
              {profile.interests.map((interest, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-full border border-white/10 bg-carbon/60 text-xs font-medium text-mist"
                >
                  {interest}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
