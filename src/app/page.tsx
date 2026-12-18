"use client";

import { useState, useEffect } from "react";
import { useI18n } from "@/i18n/I18nContext";
import { Intro } from "@/components/sections/Intro";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Lab } from "@/components/sections/Lab";
import { Contact } from "@/components/sections/Contact";
import { CustomCursor } from "@/components/common/CustomCursor";
import { ParticlesBackground } from "@/components/three/ParticlesBackground";
import { GridBackground } from "@/components/three/GridBackground";
import { AuroraOrbs } from "@/components/three/AuroraOrbs";
import { site } from "@/config/site";

export default function Home() {
  const { dict } = useI18n();
  const [showIntro, setShowIntro] = useState(true);
  const [introDone, setIntroDone] = useState(false);

  // Affiche l'intro une seule fois par session
  useEffect(() => {
    const hasSeen = sessionStorage.getItem("intro-seen");
    if (hasSeen) {
      setShowIntro(false);
      setIntroDone(true);
    }
  }, []);

  const handleIntroFinish = () => {
    sessionStorage.setItem("intro-seen", "true");
    setShowIntro(false);
    setIntroDone(true);
  };

  return (
    <>
      {/* Arrière-plan vivant (global) */}
      <ParticlesBackground />
      <GridBackground />
      <AuroraOrbs />

      {/* Curseur personnalisé */}
      <CustomCursor />

      {/* Écran d'introduction */}
      {showIntro && (
        <Intro
          t={dict}
          onFinish={handleIntroFinish}
        />
      )}

      {/* Contenu principal */}
      <div className="relative z-10" style={{ opacity: introDone ? 1 : 0 }}>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Lab />
        <Contact />
      </div>
    </>
  );
}
