"use client";
import React from "react";

import { motion } from "framer-motion";
import { useI18n } from "@/i18n/I18nContext";
import { SectionHeader } from "@/components/common/SectionHeader";

interface SkillItem {
  name: string;
  desc: string;
}

/**
 * Compétences avec cartes interactives : grille 2→4 cols,
 * hover lift, progress bar animée et icône couleur par catégorie.
 */
export function Skills() {
  const { dict } = useI18n();
  const t = dict;

  const groups: {
    title: string;
    items: SkillItem[];
  }[] = [
    {
      title: t.skills.categories.frontend,
      items: [
        { name: t.skills.items.html.name, desc: t.skills.items.html.desc },
        { name: t.skills.items.css.name, desc: t.skills.items.css.desc },
        { name: t.skills.items.js.name, desc: t.skills.items.js.desc },
        { name: t.skills.items.react.name, desc: t.skills.items.react.desc },
      ],
    },
    {
      title: t.skills.categories.backend,
      items: [
        { name: t.skills.items.python.name, desc: t.skills.items.python.desc },
        { name: t.skills.items.php.name, desc: t.skills.items.php.desc },
        { name: t.skills.items.node.name, desc: t.skills.items.node.desc },
      ],
    },
    {
      title: t.skills.categories.ai,
      items: [
        { name: t.skills.items.ai.name, desc: t.skills.items.ai.desc },
        { name: t.skills.items.automation.name, desc: t.skills.items.automation.desc },
      ],
    },
    {
      title: t.skills.categories.saas,
      items: [
        { name: t.skills.items.saas.name, desc: t.skills.items.saas.desc },
        { name: t.skills.items.deploy.name, desc: t.skills.items.deploy.desc },
      ],
    },
  ];

  return (
    <section id="skills" className="relative pb-24 lg:pb-32 scroll-mt-24">
      <SectionHeader id="skills" index="02" />
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        {groups.map((group) => (
          <div key={group.title} className="mb-16">
            <h3 className="mb-6 text-xl font-display font-semibold text-violet-soft tracking-tight">
              {group.title}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {group.items.map((skill) => (
                <SkillCard key={skill.name} skill={skill} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function SkillCard({
  skill,
}: {
  skill: SkillItem;
}) {
  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -4 }}
      className="glass rounded-xl p-5 border border-white/10 group-hover:border-violet-soft/40 transition-all duration-300 group"
    >
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
      <div className="flex items-center gap-3 mb-3">
        <div className="w-9 h-9 rounded-lg border border-white/10 bg-carbon/80 flex items-center justify-center shadow-[0_0_12px_rgba(255,255,255,0.05)]">
          {skill.name.charAt(0)}
        </div>
        <h4 className="font-display font-semibold text-pearl">{skill.name}</h4>
      </div>
      <p className="text-xs text-dim leading-relaxed mb-3">{skill.desc}</p>

      {/* Progress bar interactive (0%→100% au hover) */}
      <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden group-hover:bg-white/10 transition-colors">
        <motion.div
          animate={{ width: 85 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="h-full rounded-full bg-gradient-to-r from-gold to-violet shadow-[0_0_8px_rgba(255,255,255,0.15)]"
        />
      </div>
    </motion.div>
  );
}
