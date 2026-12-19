"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useI18n } from "@/i18n/I18nContext";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ProjectMotif, TiltPanel } from "@/components/common/ProjectMotif";
import { StatusBadge } from "@/components/common/StatusBadge";
import { projects, projectLabels, type Project } from "@/data/projects";

export function Projects() {
  const { dict } = useI18n();

  return (
    <section id="projects" className="relative scroll-mt-24 pb-24 lg:pb-32">
      <SectionHeader id="projects" index="03" />

      <div className="mx-auto max-w-6xl space-y-20 px-6 md:space-y-28 md:px-10">
        {projects.map((project, i) => (
          <ProjectRow key={project.id} project={project} index={i} />
        ))}
      </div>

      <p className="mt-20 text-center text-sm text-dim">{dict.projects.comingSoon}</p>
    </section>
  );
}

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const { dict, locale } = useI18n();
  const c = project.content[locale];
  const labels = projectLabels[locale];
  const flip = index % 2 === 1;
  const num = String(index + 1).padStart(2, "0");

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16"
    >
      <div className={`lg:col-span-6 ${flip ? "lg:order-2" : ""}`}>
        <div className="flex items-center gap-4">
          <span className="font-mono text-sm text-gold">{num}</span>
          <span className="h-px w-8 bg-gold/50" aria-hidden="true" />
          <span className="eyebrow !text-mist">{project.kind[locale]}</span>
        </div>

        <h3 className="mt-5 font-display text-4xl font-semibold tracking-tight text-pearl md:text-5xl">
          {project.name}
        </h3>
        <p className="mt-4 max-w-md text-base leading-relaxed text-mist">{c.tagline}</p>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <StatusBadge status={project.status} />
          <span className="text-xs text-dim">{project.year[locale]}</span>
        </div>

        <p className="mt-6 text-xs leading-relaxed text-dim">
          <span className="text-mist">{labels.stack} : </span>
          {project.technologies.join(" · ")}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 rounded-md bg-gold px-5 py-2.5 text-sm font-semibold text-void transition-colors hover:bg-gold-soft"
            >
              {dict.projects.demo}
              <ArrowUpRight
                size={15}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          )}
          <Link
            href={`/projets/${project.slug}`}
            className="text-sm font-medium text-pearl underline-offset-8 transition-colors hover:text-gold hover:underline"
          >
            {dict.projects.cta}
          </Link>
        </div>
      </div>

      <div className={`lg:col-span-6 ${flip ? "lg:order-1" : ""}`}>
        <Link href={`/projets/${project.slug}`} aria-label={project.name} tabIndex={-1}>
          <TiltPanel>
            <ProjectMotif id={project.id} />
          </TiltPanel>
        </Link>
      </div>
    </motion.article>
  );
}