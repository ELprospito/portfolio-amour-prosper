"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/common/SectionHeader";
import { useI18n } from "@/i18n/I18nContext";

/**
 * Labo expérimental : trois mini-expériences interactives.
 * Particules (2D canvas), Cube (CSS 3D), Démo IA (règles + choix rapide).
 */
export function Lab() {
  const { dict } = useI18n();
  const t = dict;

  return (
    <section id="lab" className="relative pb-24 lg:pb-32 scroll-mt-24">
      <SectionHeader id="lab" index="05" />
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <h3 className="text-2xl font-display font-semibold text-pearl">{t.lab.title}</h3>
          <p className="mt-2 text-mist">{t.lab.subtitle}</p>
        </motion.div>

        {/* 1. Champ de particules */}
        <ParticleLab />

        {/* 2. Grille / cube 3D */}
        <CubeLab />

        {/* 3. Démo IA */}
        <AiLab />
      </div>
    </section>
  );
}

/* ---------- 1. Champ de particules 2D ---------- */
function ParticleLab() {
  const { dict } = useI18n();
  const t = dict;
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<{ x: number; y: number; vx: number; vy: number; r: number; hue: number }[]>([]);
  const w = useRef<number>(0);
  const h = useRef<number>(0);
  const mouse = { x: -9999, y: -9999 };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Initialisation
    const init = () => {
      const rect = canvas.getBoundingClientRect();
      w.current = rect.width;
      h.current = rect.height;
      canvas.width = w.current;
      canvas.height = h.current;
      const count = Math.min(180, Math.max(65, Math.floor((w.current * h.current) / 7500)));
      const data: typeof particlesRef.current = [];
      for (let i = 0; i < count; i++) {
        data.push({
          x: Math.random() * w.current,
          y: Math.random() * h.current,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          r: 1.4 + Math.random() * 1.4,
          hue: 245 + Math.random() * 65, // range oranges/or/vert
        });
      }
      particlesRef.current = data;
    };

    init();
    window.addEventListener("resize", init);

    // Mouvement souris
    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };
    canvas.addEventListener("mousemove", onMove);
    canvas.addEventListener("mouseleave", onLeave);

    // Boucle d'animation
    let raf: number;
    const tick = () => {
      ctx.clearRect(0, 0, w.current, h.current);
      // Connexions subtiles
      for (let i = 0; i < particlesRef.current.length; i++) {
        for (let j = i + 1; j < particlesRef.current.length; j++) {
          const dx = particlesRef.current[i].x - particlesRef.current[j].x;
          const dy = particlesRef.current[i].y - particlesRef.current[j].y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 10000) {
            const alpha = Math.max(0, 1 - Math.sqrt(d2) / 80) * 0.22;
            ctx.strokeStyle = `rgba(255,255,255,${alpha})`;
            ctx.beginPath();
            ctx.moveTo(particlesRef.current[i].x, particlesRef.current[i].y);
            ctx.lineTo(particlesRef.current[j].x, particlesRef.current[j].y);
            ctx.stroke();
          }
        }
      }
      // Mise à jour particules + attraction souris
      for (const p of particlesRef.current) {
        if (mouse.x > 0) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const d = Math.hypot(dx, dy);
          if (d > 0 && d < 120) {
            const f = (120 - d) / 120 * 0.08;
            p.vx += (dx / d) * f;
            p.vy += (dy / d) * f;
          }
        }
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w.current) p.vx *= -1;
        if (p.y < 0 || p.y > h.current) p.vy *= -1;
        ctx.fillStyle = `hsla(${p.hue}, 85%, 68%, 0.85)`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("resize", init);
    };
  }, []);

  return (
    <div className="mb-16">
      <h4 className="text-lg font-display font-semibold text-pearl mb-4">
        {t.lab.experiments[0].name}
      </h4>
      <p className="text-sm text-mist mb-4">{t.lab.experiments[0].description}</p>
      <div
        className="relative h-64 md:h-80 rounded-2xl border border-white/10 overflow-hidden glass"
        onMouseEnter={() => canvasRef.current?.dispatchEvent(new MouseEvent("mousemove"))}
      >
        <canvas ref={canvasRef} className="w-full h-full" />
      </div>
      <p className="text-xs text-dim mt-2">• Déplacez le curseur pour influencer le champ.</p>
    </div>
  );
}

/* ---------- 2. Cube / grille 3D CSS ---------- */
function CubeLab() {
  const { dict } = useI18n();
  const t = dict;

  return (
    <div className="mb-16">
      <h4 className="text-lg font-display font-semibold text-pearl mb-4">
        {t.lab.experiments[1].name}
      </h4>
      <p className="text-sm text-mist mb-4">{t.lab.experiments[1].description}</p>

      <div className="relative h-64 md:h-80 rounded-2xl border border-white/10 glass overflow-hidden">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "linear-gradient(rgba(160,130,255,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(160,130,255,.12) 1px, transparent 1px)",
            backgroundSize: "38px 38px",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-br from-violet/10 via-transparent to-gold/10" />

        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{ perspective: "900px" }}>
          <motion.div
            className="relative w-40 h-40 md:w-52 md:h-52"
            style={{ transformStyle: "preserve-3d" }}
            animate={{ rotateX: [0, 360], rotateY: [0, 360] }}
            transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          >
            <div className="absolute inset-0 rounded-full border border-violet-soft/70 shadow-[0_0_35px_rgba(150,110,255,0.2)]"
              style={{ transform: "rotateY(65deg)" }} />
            <div className="absolute inset-0 rounded-full border border-gold/70"
              style={{ transform: "rotateX(65deg)" }} />
            <div className="absolute inset-4 rounded-full border border-white/30"
              style={{ transform: "rotateY(45deg) rotateX(45deg)" }} />
            <div className="absolute inset-[28%] rounded-2xl border border-violet-soft bg-violet/20 shadow-[0_0_45px_rgba(160,120,255,0.45)]"
              style={{ transform: "rotateX(45deg) rotateY(45deg)" }} />
            <div className="absolute inset-0 flex items-center justify-center text-4xl text-gold"
              style={{ transform: "translateZ(35px)" }}>
              ◈
            </div>
          </motion.div>
        </div>

        <motion.div
          className="absolute top-[22%] left-[22%] w-2 h-2 rounded-full bg-gold shadow-[0_0_15px_#e8c77a]"
          animate={{ y: [0, 18, 0], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-[25%] right-[23%] w-2 h-2 rounded-full bg-violet-soft shadow-[0_0_15px_#a78bfa]"
          animate={{ y: [0, -20, 0], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 5, repeat: Infinity }}
        />

        <div className="absolute bottom-4 left-5 text-[10px] tracking-[0.25em] text-mist/60">
          INTERACTIVE 3D SYSTEM
        </div>
        <div className="absolute top-4 right-5 text-[10px] tracking-widest text-gold/70">
          03D / LAB
        </div>
      </div>
    </div>
  );
}
/* ---------- 3. Démo IA (choix rapide + réponse textuelle) ---------- */
const aiResponses: Record<string, string> = {
  ai: "Intelligence artificielle : entraînement de modèles sur données pour prédire, générer ou automatiser.",
  python: "Python : langage polyvalent pour backend, data, automatisation et IA.",
  php: "PHP : langage robuste pour le développement web backend rapide.",
  "full-stack": "Full-Stack : maîtrise frontend et backend, du HTML aux APIs.",
  saas: "SaaS : logiciel en ligne : de l'idée au MRR via auth, billing, déploiement.",
  email: "E-mail : votre adresse de contact configurée dans le footer.",
};

function AiLab() {
  const { dict } = useI18n();
  const t = dict;
  const [input, setInput] = useState("");
  const [output, setOutput] = useState<string | null>(null);

  const respond = () => {
    const query = input.trim().toLowerCase();
    const key = Object.keys(aiResponses).find((k) => query.includes(k));
    setOutput(key ? aiResponses[key] : null);
  };

  return (
    <div className="mb-16">
      <h4 className="text-lg font-display font-semibold text-pearl mb-4">
        {t.lab.experiments[2].name}
      </h4>
      <p className="text-sm text-mist mb-4">{t.lab.experiments[2].description}</p>
      <div className="glass rounded-2xl p-6 border border-white/10">
        <div className="flex flex-wrap gap-2 mb-4">
          {["ai", "python", "php", "full-stack", "saas", "email"].map((k) => (
            <button
              key={k}
              onClick={() => setInput(k)}
              className="text-xs px-3 py-1 rounded-full border border-white/10 bg-carbon/60 text-mist hover:text-violet-soft hover:border-violet-soft/50 transition-colors"
            >
              {k}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && respond()}
            className="flex-1 rounded-lg border border-white/10 bg-carbon/60 px-4 py-3 text-pearl placeholder:text-dim focus:outline-none focus:border-violet-soft"
            placeholder="Posez votre question…"
            aria-label="Question à la démo IA"
          />
          <button
            onClick={respond}
            className="rounded-lg bg-gold text-void px-5 font-semibold hover:bg-gold-soft transition-colors"
          >
            Envoyer
          </button>
        </div>
        {output && (
          <div className="mt-4 p-4 rounded-xl bg-carbon/60 border border-white/10 text-sm text-pearl">
            {output}
          </div>
        )}
      </div>
    </div>
  );
}



