"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { useI18n } from "@/i18n/I18nContext";
import { MagneticButton } from "@/components/common/MagneticButton";
import { ScrollIndicator } from "@/components/common/ScrollIndicator";
import { HeroOrb } from "@/components/three/HeroOrb";
import { site } from "@/config/site";

export function Hero() {
  const { dict } = useI18n();
  const t = dict;

  // Opacité selon le défilement (parallaxe subtile)
  const { scrollY } = useScroll();
  const fadeOut = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <section id="home" className="relative pt-32 md:pt-48 pb-24 md:pb-32 overflow-hidden">
      {/* Zone centrale sombre derrière le contenu */}
      <div className="absolute inset-0 -z-10 pointer-events-none center-dark" />

      {/* Orbe 3D + halos */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[800px] h-[800px] md:w-[1000px] md:h-[1000px]">
          <HeroOrb />
        </div>
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-gold/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-1/5 right-1/5 w-[500px] h-[500px] bg-violet/10 blur-[140px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-10 text-center">
        {/* Badge de disponibilité */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-carbon/80 px-4 py-1.5 text-xs font-medium text-gold glass mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
          {t.hero.availability}
        </motion.div>

        {/* Nom + Signature */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mb-6"
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-black tracking-tighter text-pearl leading-tight">
            ALAGBO AMOUR PROSPER
          </h1>
          <span className="block mt-2 text-[12px] md:text-[14px] uppercase tracking-[0.3em] font-display font-semibold text-gold/90">
            ELprospito · DEVELOPER · AI ENTHUSIAST
          </span>
        </motion.div>

        {/* Titre principal */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-4 md:mt-6 text-4xl md:text-5xl font-display font-black tracking-tight leading-tight text-pearl mb-8"
        >
          {t.hero.headline}
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-2 text-lg md:text-xl text-pearl/90 leading-relaxed max-w-2xl mx-auto mb-10 md:mb-12"
        >
          {t.hero.subhead}
        </motion.p>

        {/* Boutons CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <MagneticButton
            onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            className="px-8 py-4 text-base font-semibold bg-gold text-void hover:bg-gold-soft shadow-[0_0_25px_rgba(214,179,106,0.4)] transition-all"
          >
            <span className="flex items-center gap-2">
              {t.hero.ctaProjects}
              <ArrowRight size={20} strokeWidth={2} />
            </span>
          </MagneticButton>
          {site.email ? (
            <a
              href={`mailto:${site.email}`}
              className="px-8 py-4 text-base font-semibold glass hover:bg-carbon/80 transition-all flex items-center gap-2"
            >
              <Mail size={20} strokeWidth={2} />
              {t.hero.ctaContact}
            </a>
          ) : (
            <a
              href="#contact"
              className="px-8 py-4 text-base font-semibold glass hover:bg-carbon/80 transition-all flex items-center gap-2"
            >
              {t.hero.ctaContact}
            </a>
          )}
        </div>

        <ScrollIndicator />
      </div>
    </section>
  );
}
