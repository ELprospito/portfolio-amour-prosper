/**
 * Page dynamique de détail de projet.
 * Charge le projet via le slug depuis src/data/projects.ts
 */

"use client";

import { useParams } from "next/navigation";
import { useState, useEffect } from "react";
import { useI18n } from "@/i18n/I18nContext";
import { getProjectBySlug } from "@/data/projects";
import { SectionHeader } from "@/components/common/SectionHeader";
import { MagneticButton } from "@/components/common/MagneticButton";

interface ProjectPageProps {
  t: ReturnType<typeof useI18n>["dict"];
}

export default function ProjetDetailPage() {
  const { slug } = useParams();
  const { dict } = useI18n();
  const [project, setProject] = useState<{
    id: string;
    name: string;
    description: string;
    longDescription: string;
    technologies: string[];
    demoUrl?: string;
    githubUrl?: string;
    year: string;
  } | null>(null);

  useEffect(() => {
    if (slug) {
      const p = getProjectBySlug(slug as string);
      if (p) {
        setProject({
          id: p.id,
          name: p.name,
          description: p.description,
          longDescription: p.longDescription,
          technologies: p.technologies,
          demoUrl: p.demoUrl,
          githubUrl: p.githubUrl,
          year: p.year,
        });
      }
    }
  }, [slug]);

  if (!project) {
    return (
      <section
        className="relative flex items-center justify-center min-h-screen pt-32 text-center text-pearl"
      >
        <h1 className="text-5xl font-display font-black">
          {dict.projects.notFound || "Projet non trouvé"}
        </h1>
      </section>
    );
  }

  const t = dict;
  const isExternal = project.demoUrl
    ? project.demoUrl.startsWith("http")
    : false;

  return (
    <section
      className="relative pb-24 lg:pb-32 scroll-mt-24 bg-void overflow-hidden"
    >
      <SectionHeader id="projects" index="03" />

      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid-cols-1 lg:grid-cols-2 gap-16 items-start md:pt-20">
          {/* Infos du projet */}
          <div>
            <h1 className="text-4xl md:text-5xl font-display font-black tracking-tight text-pearl mb-4">
              {project.name}
            </h1>
            <p className="text-dim text-sm mb-8 line-clamp-4">
              {project.description}
            </p>

            {/* Technologies */}
            <div className="mb-8 flex flex-wrap gap-2">
              {project.technologies.map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium bg-carbon/60 text-pearl"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Lien de démo */}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 text-base font-medium bg-gold text-void hover:bg-gold-soft shadow-[0_0_25px_rgba(214,179,106,0.4)] transition-all"
              >
                {t.projects.demo}
              </a>
            )}

            {/* GitHub */}
            {project.githubUrl && (
              <div className="mt-4">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-violet-soft hover:text-pearl transition-colors"
                >
                  Voir le code source sur GitHub
                </a>
              </div>
            )}
          </div>

          {/* Description longue */}
          <div className="pt-8 border-l border-white/10 pl-8">
            <h2 className="text-2xl font-display font-bold text-violet-soft mb-6">
              {t.projects.description}
            </h2>
            <p className="text-dim leading-relaxed">
              {project.longDescription}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
