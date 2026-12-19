import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Lab } from "@/components/sections/Lab";
import { Contact } from "@/components/sections/Contact";
import { GridBackground } from "@/components/three/GridBackground";
import { TechMarquee } from "@/components/common/TechMarquee";

export default function Home() {
  return (
    <>
      <GridBackground />
      <div className="relative z-10">
        <Hero />
        <TechMarquee />
        <div className="h-20 md:h-28" aria-hidden="true" />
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