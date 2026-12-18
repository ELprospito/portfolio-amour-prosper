"use client";

import { motion } from "framer-motion";
import { useI18n } from "@/i18n/I18nContext";
import { SectionHeader } from "@/components/common/SectionHeader";
import { projects, Project } from "@/data/projects";
import Link from "next/link";

export function Projects() {
  const { dict } = useI18n();
  const t = dict;

  // Dates utilisées uniquement pour le tri : aucune date inventée.
  const projectDates: Record<string, number> = {
    chronos: Date.UTC(2026, 2, 1),
    recoverflow: Date.UTC(2026, 3, 1),
    cvgen: Date.UTC(2026, 6, 1),
    leadproof: Date.UTC(2027, 0, 1),
  };

  const compareProjects = (a: Project, b: Project, descending = false) => {
    const dateA = projectDates[a.id];
    const dateB = projectDates[b.id];

    if (dateA === undefined && dateB === undefined) return 0;
    if (dateA === undefined) return 1;
    if (dateB === undefined) return -1;

    return descending ? dateB - dateA : dateA - dateB;
  };

  // Grille : du plus récent au plus ancien.
  const gridProjects = [...projects].sort(
    (a, b) => compareProjects(a, b, true)
  );

  // Timeline : du plus ancien au plus récent.
  const timelineProjects = [...projects].sort(
    (a, b) => compareProjects(a, b)
  );

  return (
    <section id="projects" className="relative pb-32 lg:pb-40 scroll-mt-24 overflow-hidden">
      <SectionHeader id="projects" index="03" />

      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Timeline chronologique */}
        <div className="mb-24 relative">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-[calc(100%-4rem)] bg-gradient-to-b from-white/10 via-white/5 to-transparent"
          />
          {timelineProjects.map((project, i) => (
            <TimelineItem
              key={project.id}
              project={project}
              index={i}
              isLast={i === timelineProjects.length - 1}
            />
          ))}
        </div>

        {/* Grille des projets — du plus récent au plus ancien */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {gridProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-dim text-sm">
            {dict.projects.comingSoon || "D'autres projets arrivent…"}
          </p>
        </div>
      </div>
    </section>
  );
}

function TimelineItem({
  project,
  index,
  isLast,
}: {
  project: Project;
  index: number;
  isLast: boolean;
}) {
  const { dict } = useI18n();
  const t = dict;

  // Couleurs par catégorie
  const categoryColors: Record<string, string> = {
    Géospatiale: "from-blue-500 to-teal-500",
    SaaS: "from-gold to-amber-500",
    Automatisation: "from-violet-500 to-purple-500",
    "Intelligence artificielle": "from-fuchsia-500 to-pink-500",
    Fintech: "from-emerald-500 to-teal-500",
    "Website Reliability": "from-red-500 to-rose-500",
  };

  const colors = categoryColors[project.category] ?? "from-gold to-violet";

  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="relative pl-16 md:pl-20 mb-12"
    >
      {/* Point de timeline avec couleur de catégorie */}
      <div className="absolute left-0 top-2 w-4 h-4 rounded-full bg-gradient-to-br {colors} border-2 border-void shadow-[0_0_12px_rgba(214,179,106,0.6)]" style={{ background: `linear-gradient(135deg, ${colors.split(" ")[1]}, ${colors.split(" ")[3]})` }} />
      {!isLast && (
        <div className="absolute left-0 top-6 w-px h-[calc(100%-1rem)] bg-white/10" />
      )}

      <div className="glass rounded-xl p-5 border border-white/10 hover:bg-carbon/50 hover:border-white/20 transition-colors">
        <div className="flex items-start gap-3 mb-2">
          <span className="text-xs font-display font-bold text-violet-soft uppercase tracking-wider">
            {project.year}
          </span>
          <span className="ml-auto text-[10px] uppercase tracking-wider font-semibold text-dim">
            {project.status}
          </span>
        </div>
        <h4 className="font-display font-bold text-pearl mb-1">{project.name}</h4>
        <p className="text-xs text-mist line-clamp-2">{project.description}</p>
      </div>
    </motion.div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const { dict } = useI18n();
  const t = dict;
  const hasDemo = Boolean(project.demoUrl);
  const yearLabel = project.year.includes("Non vérifiée")
    ? "Date à compléter"
    : project.year;

  // Couleurs de la carte selon la catégorie
  const categoryAccent: Record<string, { border: string; bg: string; text: string }> = {
    Géospatiale: { border: "border-blue-500/30", bg: "bg-blue-500/10", text: "text-blue-400" },
    SaaS: { border: "border-gold/30", bg: "bg-gold/10", text: "text-gold" },
    Automatisation: { border: "border-violet/30", bg: "bg-violet/10", text: "text-violet-soft" },
    Fintech: { border: "border-emerald/30", bg: "bg-emerald/10", text: "text-emerald-400" },
    "Website Reliability": { border: "border-rose/30", bg: "bg-rose/10", text: "text-rose-400" },
  };

  const accent = categoryAccent[project.category] ?? categoryAccent["SaaS"];

  return (
    <motion.div
      whileHover={{ y: -6 }}
      className={`group relative rounded-2xl p-8 border ${accent.border} bg-carbon/40 backdrop-blur-sm hover:bg-carbon/60 hover:border-white/30 transition-all duration-300 overflow-hidden`}
    >
      {/* Badge catégorie - haut gauche */}
      <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] uppercase tracking-wider font-semibold ${accent.bg} ${accent.text} border ${accent.border}`}>
        {project.category}
      </div>

      {/* Numéro du projet - haut droite */}
      <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-gradient-to-br from-gold to-violet flex items-center justify-center text-[10px] font-display font-black text-void tracking-tighter shadow-[0_0_15px_rgba(214,179,106,0.4)]">
        {project.featuredNumber ?? "?"}
      </div>

      {/* Illustration - si disponible */}
      {project.illustration && (
        <div className="mb-6 aspect-video rounded-xl bg-gradient-to-br from-white/5 via-transparent to-white/5 overflow-hidden border border-white/5">
          <img
            src={project.illustration}
            alt={`${project.name} - illustration`}
            className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-500"
            loading="lazy"
          />
        </div>
      )}

      <div className="relative z-10">
        <h3 className="text-xl font-display font-bold tracking-tight text-pearl mb-3">
          {project.name}
        </h3>
        <p className="text-sm text-dim leading-relaxed line-clamp-3 mb-4">
          {project.description}
        </p>
      </div>

      {/* Date de création */}
      <div className="flex items-center gap-2 mb-5 text-sm">
        <span className="w-1.5 h-1.5 rounded-full bg-gold" />
        <span className="font-medium text-mist">Créé : {yearLabel}</span>
      </div>

      {/* Technologies */}
      <div className="flex flex-wrap gap-2 mb-6">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-[10px] font-medium bg-carbon/60 text-pearl border border-white/5"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Statut avec indicateur visuel */}
      <div className="flex items-center gap-2 mb-6">
        <StatusIndicator status={project.status} />
      </div>

      {/* Bouton d'action */}
      <div className="mt-auto pt-6 border-t border-white/5">
        {hasDemo && project.demoUrl ? (
          <Link
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 rounded-lg border border-gold/50 bg-gold text-void text-sm font-semibold flex items-center justify-center gap-2 hover:bg-gold-soft hover:shadow-[0_0_20px_rgba(214,179,106,0.4)] transition-all"
          >
            {t.projects.demo || "Voir la démo"}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </Link>
        ) : (
          <button
            disabled
            className="w-full py-3.5 rounded-lg border border-white/10 bg-carbon/60 text-sm font-semibold text-dim cursor-not-allowed flex items-center justify-center gap-2"
          >
            {project.status === "En développement" ? "En développement" : "Bientôt disponible"}
          </button>
        )}
      </div>
    </motion.div>
  );
}

function StatusIndicator({ status }: { status: string }) {
  const statusConfig: Record<string, { color: string; text: string; pulse: boolean }> = {
    "En ligne": { color: "bg-green-500", text: "En ligne", pulse: true },
    "Landing page publique": { color: "bg-amber-500", text: "Landing page publique", pulse: true },
    "En développement": { color: "bg-violet-500", text: "En développement", pulse: false },
    "Expérimental": { color: "bg-blue-500", text: "Expérimental", pulse: false },
  };

  const config = statusConfig[status] ?? { color: "bg-gray-500", text: status, pulse: false };

  return (
    <span className={`flex items-center gap-2 text-xs uppercase tracking-wider font-medium ${config.text.includes("En ligne") || config.text.includes("Landing") ? "text-green-400" : config.text.includes("développement") ? "text-violet-soft" : "text-blue-400"}`}>
      <span className={`w-2 h-2 rounded-full ${config.color} ${config.pulse ? "animate-pulse" : ""} shadow-[0_0_8px_${config.color.replace("bg-", "")}]`} />
      {config.text}
    </span>
  );
}
