"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useI18n } from "@/i18n/I18nContext";
import { projects } from "@/data/projects";
import { statusKeys } from "@/data/status";

// Le noyau 3D n'est chargé que sur écran large et sans « réduire les animations »
const HeroOrb = dynamic(
  () => import("@/components/three/HeroOrb").then((m) => m.HeroOrb),
  { ssr: false }
);

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0 },
};

export function Hero() {
  const { dict } = useI18n();
  const t = dict.hero;
  const [showOrb, setShowOrb] = useState(false);
  const current = projects.find((p) => p.status === "En développement");
  const words = t.headline.split(" ");

  const { scrollY } = useScroll();
  const orbY = useTransform(scrollY, [0, 700], [0, 90]);

  useEffect(() => {
    const mq = window.matchMedia(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)"
    );
    const update = () => setShowOrb(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100svh-5rem)] items-center overflow-hidden pb-16 md:min-h-[calc(100svh-8rem)] md:pb-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-1/3 h-[420px] w-[420px] rounded-full bg-gold/[0.07] blur-[120px]"
      />

      {showOrb && (
        <motion.div
          aria-hidden="true"
          style={{ y: orbY }}
          className="pointer-events-none absolute inset-0"
        >
          <div className="absolute -right-24 top-1/2 h-[640px] w-[640px] -translate-y-1/2 lg:-right-10 lg:h-[780px] lg:w-[780px]">
            <HeroOrb />
          </div>
        </motion.div>
      )}

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 md:px-10">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
          className="max-w-3xl"
        >
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="eyebrow flex items-center gap-3"
          >
            <span className="h-px w-8 bg-gold/70" aria-hidden="true" />
            ALAGBO Amour Prosper · ELprospito
          </motion.p>

          <motion.h1
            aria-label={t.headline}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07 } } }}
            className="mt-6 font-display text-[clamp(2.5rem,7vw,5.25rem)] font-semibold leading-[1.02] tracking-tight text-pearl"
          >
            {words.map((w, i) => (
              <span
                key={`${w}-${i}`}
                aria-hidden="true"
                className="mr-[0.22em] inline-block overflow-hidden pb-[0.1em] align-bottom"
              >
                <motion.span
                  variants={{ hidden: { y: "105%" }, show: { y: 0 } }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block"
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </motion.h1>

          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="mt-6 text-xs uppercase tracking-[0.18em] text-gold/90"
          >
            {t.badge}
          </motion.p>

          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="mt-4 max-w-xl text-base leading-relaxed text-mist md:text-lg"
          >
            {t.subhead}
          </motion.p>

          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-md bg-gold px-6 py-3 text-sm font-semibold text-void transition-colors hover:bg-gold-soft"
            >
              {t.ctaProjects}
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center py-3 text-sm font-medium text-pearl underline-offset-8 transition-colors hover:text-gold hover:underline"
            >
              {t.ctaContact}
            </a>
          </motion.div>

          {current && (
            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="mt-14 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-white/[0.08] pt-6 text-sm"
            >
              <span className="eyebrow !text-dim">{t.currently}</span>
              <span className="text-pearl">{current.name}</span>
              <span className="text-dim" aria-hidden="true">
                ·
              </span>
              <span className="text-mist">{dict.status[statusKeys[current.status]]}</span>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}