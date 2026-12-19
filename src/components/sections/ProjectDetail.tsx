"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useI18n } from "@/i18n/I18nContext";
import { getProjectBySlug, projectLabels } from "@/data/projects";
import { ProjectMotif, TiltPanel } from "@/components/common/ProjectMotif";
import { StatusBadge } from "@/components/common/StatusBadge";

export function ProjectDetail({ slug }: { slug: string }) {
  const { dict, locale } = useI18n();
  const project = getProjectBySlug(slug);
  if (!project) return null;

  const c = project.content[locale];
  const l = projectLabels[locale];

  return (
    <article className="mx-auto max-w-6xl px-6 pb-24 pt-8 md:px-10 lg:pb-32">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 text-sm text-mist transition-colors hover:text-gold"
      >
        <ArrowLeft size={15} />
        {l.back}
      </Link>

      <header className="mt-10 grid items-center gap-12 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="lg:col-span-7"
        >
          <p className="eyebrow">{project.kind[locale]}</p>
          <h1 className="mt-5 font-display text-5xl font-semibold tracking-tight text-pearl md:text-6xl">
            {project.name}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-mist">{c.tagline}</p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <StatusBadge status={project.status} />
            <span className="text-sm text-dim">{project.year[locale]}</span>
          </div>

          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-8 inline-flex items-center gap-1.5 rounded-md bg-gold px-6 py-3 text-sm font-semibold text-void transition-colors hover:bg-gold-soft"
            >
              {dict.projects.demo}
              <ArrowUpRight
                size={15}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          )}
        </motion.div>

        <div className="lg:col-span-5">
          <TiltPanel>
            <ProjectMotif id={project.id} />
          </TiltPanel>
        </div>
      </header>

      <div className="mt-20 border-t border-white/[0.08]">
        <Block label={l.problem}>
          <p className="max-w-2xl text-lg leading-relaxed text-pearl">{c.problem}</p>
        </Block>
        <Block label={l.idea}>
          <p className="max-w-2xl text-lg leading-relaxed text-pearl">{c.idea}</p>
        </Block>
        <Block label={c.featuresLabel}>
          <ul className="max-w-2xl space-y-3">
            {c.features.map((f) => (
              <li key={f} className="flex gap-3 text-base leading-relaxed text-mist">
                <span className="mt-[0.7em] h-px w-4 shrink-0 bg-gold" aria-hidden="true" />
                {f}
              </li>
            ))}
          </ul>
        </Block>
        {c.result && (
          <Block label={l.result}>
            <p className="max-w-2xl font-mono text-sm leading-relaxed text-gold">{c.result}</p>
          </Block>
        )}
        <Block label={l.stack}>
          <p className="text-base text-mist">{project.technologies.join(" · ")}</p>
        </Block>
        {c.note && (
          <Block label={l.note}>
            <p className="max-w-2xl text-base leading-relaxed text-mist">{c.note}</p>
          </Block>
        )}
      </div>
    </article>
  );
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-4 border-b border-white/[0.08] py-10 md:grid-cols-12 md:gap-10">
      <h2 className="eyebrow md:col-span-3">{label}</h2>
      <div className="md:col-span-9">{children}</div>
    </section>
  );
}