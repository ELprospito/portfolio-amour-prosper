/**
 * Compétences = technologies réellement utilisées dans les projets.
 * Aucun niveau, aucun pourcentage : seulement la preuve (le projet).
 */

export interface SkillItem {
  name: string;
  projects: string[];
}

export interface SkillGroup {
  id: string;
  title: { fr: string; en: string };
  items: SkillItem[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: "web",
    title: { fr: "Développement web", en: "Web development" },
    items: [
      { name: "Next.js", projects: ["CVGen", "RecoverFlow", "Portfolio"] },
      { name: "React", projects: ["CVGen", "Portfolio"] },
      { name: "TypeScript", projects: ["RecoverFlow", "Portfolio"] },
      { name: "Tailwind CSS", projects: ["Portfolio"] },
      { name: "Framer Motion", projects: ["Portfolio"] },
      { name: "Three.js", projects: ["Portfolio"] },
    ],
  },
  {
    id: "data-ai",
    title: { fr: "Données, IA & automatisation", en: "Data, AI & automation" },
    items: [
      { name: "Python", projects: ["Chronos", "CVGen Video Tool"] },
      { name: "Streamlit", projects: ["Chronos"] },
      { name: "Sentinel-2", projects: ["Chronos"] },
      { name: "Gemini API", projects: ["CVGen Video Tool"] },
      { name: "Piper TTS", projects: ["CVGen Video Tool"] },
      { name: "FFmpeg", projects: ["CVGen Video Tool"] },
    ],
  },
  {
    id: "product",
    title: { fr: "Produit & mise en ligne", en: "Product & deployment" },
    items: [
      { name: "Vercel", projects: ["CVGen", "RecoverFlow", "Portfolio"] },
      { name: "Supabase", projects: ["CVGen"] },
      { name: "Stripe", projects: ["RecoverFlow"] },
      { name: "GitHub Pages", projects: ["RecoverFlow"] },
      { name: "Resend", projects: ["Portfolio"] },
      { name: "Botpress", projects: ["Portfolio"] },
    ],
  },
];