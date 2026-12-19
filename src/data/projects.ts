/**
 * Projets officiels. Toute information affichée vient d'ici :
 * rien n'est inventé, chaque statut est le statut réel.
 */

import type { Locale } from "@/i18n";

type Localized<T> = Record<Locale, T>;

export interface ProjectContent {
  tagline: string;
  problem: string;
  idea: string;
  featuresLabel: string;
  features: string[];
  result?: string;
  note?: string;
}

export interface Project {
  id: string;
  name: string;
  slug: string;
  kind: Localized<string>;
  year: Localized<string>;
  status: "En ligne" | "En développement" | "Expérimental" | "Landing page publique";
  technologies: string[];
  demoUrl?: string;
  content: Localized<ProjectContent>;
}

export const projectLabels: Localized<{
  back: string;
  problem: string;
  idea: string;
  result: string;
  stack: string;
  note: string;
}> = {
  fr: {
    back: "Tous les projets",
    problem: "Le besoin",
    idea: "L'idée",
    result: "Exemple de résultat",
    stack: "Stack",
    note: "À savoir",
  },
  en: {
    back: "All projects",
    problem: "The need",
    idea: "The idea",
    result: "Example result",
    stack: "Stack",
    note: "Good to know",
  },
};

export const projects: Project[] = [
  {
    id: "chronos",
    name: "Chronos",
    slug: "chronos",
    kind: { fr: "Application d'analyse géospatiale", en: "Geospatial analysis application" },
    year: { fr: "Mars 2026", en: "March 2026" },
    status: "En ligne",
    technologies: ["Python", "Streamlit", "Sentinel-2"],
    demoUrl: "https://chronos-yv8mtvc4zrvvyn76s4ahxf.streamlit.app/",
    content: {
      fr: {
        tagline: "Observe les évolutions du littoral à partir d'images satellitaires Sentinel-2.",
        problem:
          "Les images satellitaires brutes ne se lisent pas directement : il faut les transformer en informations géographiques exploitables pour observer un littoral.",
        idea: "Exploiter les bandes Sentinel-2 B03 (vert) et B08 (proche infrarouge) pour détecter les contours du littoral et en mesurer la longueur.",
        featuresLabel: "Fonctionnalités",
        features: [
          "Exploitation des bandes Sentinel-2 B03 (vert) et B08 (proche infrarouge)",
          "Détection des contours géographiques du littoral",
          "Mesure de longueurs de côtes en kilomètres",
          "Visualisations cartographiques interactives",
          "Présentation de résultats géospatiaux structurés",
        ],
        result:
          "27 contours détectés d'au moins 0,3 km · 13,05 km pour le contour principal · 29,15 km de longueur totale mesurée",
      },
      en: {
        tagline: "Tracks coastline changes using Sentinel-2 satellite imagery.",
        problem:
          "Raw satellite images can't be read directly: they have to be turned into usable geographic information to observe a coastline.",
        idea: "Use Sentinel-2 bands B03 (green) and B08 (near infrared) to detect coastline contours and measure their length.",
        featuresLabel: "Features",
        features: [
          "Use of Sentinel-2 bands B03 (green) and B08 (near infrared)",
          "Detection of geographic coastline contours",
          "Coast length measurement in kilometres",
          "Interactive map visualisations",
          "Structured geospatial results",
        ],
        result:
          "27 contours detected (at least 0.3 km) · 13.05 km for the main contour · 29.15 km total measured length",
      },
    },
  },
  {
    id: "recoverflow",
    name: "RecoverFlow",
    slug: "recoverflow",
    kind: { fr: "Concept de solution SaaS", en: "SaaS solution concept" },
    year: { fr: "Avril 2026", en: "April 2026" },
    status: "Landing page publique",
    technologies: ["Stripe", "Next.js", "TypeScript", "Vercel"],
    demoUrl: "https://proe5545-del.github.io/recoverflow-landing/",
    content: {
      fr: {
        tagline:
          "Concept de solution qui détecte les paiements échoués et relance automatiquement les clients.",
        problem:
          "Un paiement échoué peut passer inaperçu et devenir un revenu perdu si personne ne relance le client.",
        idea: "Détecter les échecs de paiement sur Stripe, déclencher des relances programmées et suivre les paiements récupérés.",
        featuresLabel: "Fonctionnalités travaillées",
        features: [
          "Détection des paiements échoués sur Stripe",
          "Relances automatiques avec séquences de rappels programmées",
          "E-mails de récupération personnalisés",
          "Suivi des paiements récupérés",
        ],
        note: "Une landing page publique est en ligne depuis avril 2026. Le développement du produit est en cours : il n'est pas encore lancé en tant que solution complète.",
      },
      en: {
        tagline:
          "Solution concept that detects failed payments and automatically follows up with customers.",
        problem:
          "A failed payment can go unnoticed and become lost revenue if nobody follows up with the customer.",
        idea: "Detect payment failures on Stripe, trigger scheduled follow-ups and track recovered payments.",
        featuresLabel: "Features explored",
        features: [
          "Detection of failed payments on Stripe",
          "Automatic follow-ups with scheduled reminder sequences",
          "Personalised recovery e-mails",
          "Tracking of recovered payments",
        ],
        note: "A public landing page has been online since April 2026. Product development is ongoing: it is not yet launched as a complete solution.",
      },
    },
  },
  {
    id: "cvgen",
    name: "CVGen",
    slug: "cvgen",
    kind: { fr: "Plateforme SaaS", en: "SaaS platform" },
    year: { fr: "Juillet 2026", en: "July 2026" },
    status: "En ligne",
    technologies: ["Next.js", "React", "Supabase", "Vercel"],
    demoUrl: "https://cv-generator-gray-nine.vercel.app/",
    content: {
      fr: {
        tagline:
          "Génère des CV et des lettres de motivation avec l'aide de l'IA, avec une attention portée à la compatibilité ATS.",
        problem:
          "Adapter un CV et une lettre de motivation à chaque candidature prend du temps, et les dossiers passent souvent par des systèmes de suivi des candidatures (ATS).",
        idea: "Une plateforme qui génère CV et lettres assistés par IA, et analyse leur compatibilité avec les systèmes ATS.",
        featuresLabel: "Fonctionnalités travaillées",
        features: [
          "Génération de CV assistée par IA",
          "Lettres de motivation personnalisées",
          "Score ATS avec analyse de compatibilité",
          "Optimisation des CV pour les systèmes ATS",
          "Coach carrière avec suggestions de contenu",
          "Plusieurs modèles de CV professionnels",
          "Portfolio partageable en ligne",
          "Export PDF et formats standards",
        ],
      },
      en: {
        tagline:
          "Generates CVs and cover letters with the help of AI, with a focus on ATS compatibility.",
        problem:
          "Tailoring a CV and a cover letter to every application takes time, and applications often go through applicant tracking systems (ATS).",
        idea: "A platform that generates AI-assisted CVs and letters and analyses their compatibility with ATS.",
        featuresLabel: "Features explored",
        features: [
          "AI-assisted CV generation",
          "Personalised cover letters",
          "ATS score with compatibility analysis",
          "CV optimisation for ATS",
          "Career coach with content suggestions",
          "Several professional CV templates",
          "Shareable online portfolio",
          "PDF and standard format export",
        ],
      },
    },
  },
  {
    id: "cvgen-video",
    name: "CVGen Video Tool",
    slug: "cvgen-video",
    kind: { fr: "Outil personnel d'automatisation", en: "Personal automation tool" },
    year: { fr: "Septembre 2026", en: "September 2026" },
    status: "Expérimental",
    technologies: ["Python", "Gemini", "Piper TTS", "FFmpeg"],
    content: {
      fr: {
        tagline:
          "Automatise la création de vidéos courtes d'actualités technologiques, en ligne de commande.",
        problem:
          "Produire régulièrement des vidéos d'actualité tech demande beaucoup de travail manuel : sujet, script, voix, visuels, montage.",
        idea: "Enchaîner toutes ces étapes dans un seul outil en ligne de commande, exécuté en local.",
        featuresLabel: "Fonctionnalités",
        features: [
          "Sélection de sujets technologiques",
          "Génération de scripts à partir de faits vérifiés",
          "Voix off avec Piper TTS",
          "Visuels générés par IA (Gemini, Pollinations)",
          "Montage vidéo automatisé avec FFmpeg",
          "Musique et effets sonores",
          "Vidéos verticales 9:16 pour TikTok, Shorts et Reels",
        ],
        note: "Outil personnel exécuté en local : aucune démonstration publique pour le moment.",
      },
      en: {
        tagline: "Automates the creation of short tech news videos, from the command line.",
        problem:
          "Regularly producing tech news videos takes a lot of manual work: topic, script, voice, visuals, editing.",
        idea: "Chain all these steps in a single command-line tool, run locally.",
        featuresLabel: "Features",
        features: [
          "Tech topic selection",
          "Script generation from verified facts",
          "Voice-over with Piper TTS",
          "AI-generated visuals (Gemini, Pollinations)",
          "Automated video editing with FFmpeg",
          "Music and sound effects",
          "Vertical 9:16 videos for TikTok, Shorts and Reels",
        ],
        note: "Personal tool run locally: no public demo for now.",
      },
    },
  },
  {
    id: "leadproof",
    name: "LeadProof",
    slug: "leadproof",
    kind: { fr: "Plateforme SaaS en développement", en: "SaaS platform in development" },
    year: { fr: "Janvier 2027 (prévu)", en: "January 2027 (planned)" },
    status: "En développement",
    technologies: ["Next.js", "TypeScript", "WebSockets", "Canvas/WebGL", "PostgreSQL", "Vercel"],
    content: {
      fr: {
        tagline:
          "Website Lead Journey Reliability Platform : aider les entreprises à ne plus perdre de demandes commerciales à cause de problèmes techniques.",
        problem:
          "Une demande commerciale peut être perdue à cause d'un problème technique sur le site, sans que l'entreprise s'en aperçoive.",
        idea: "Détecter, comprendre et résoudre ces problèmes, puis le prouver. Detect. Understand. Resolve. Prove.",
        featuresLabel: "Fonctionnalités prévues",
        features: [
          "Détection des fuites de conversion sur les sites web",
          "Analyse des parcours utilisateur et des points de friction",
          "Scoring de fiabilité des leads",
          "Rapports automatisés des difficultés techniques",
          "Surveillance en temps réel des parcours critiques",
        ],
        note: "Projet en développement, déploiement prévu en janvier 2027. Il n'est pas encore lancé : aucune fonctionnalité n'est présentée comme opérationnelle.",
      },
      en: {
        tagline:
          "Website Lead Journey Reliability Platform: helping businesses stop losing commercial inquiries to technical issues.",
        problem:
          "A commercial inquiry can be lost to a technical problem on the website without the company noticing.",
        idea: "Detect, understand and resolve these problems, then prove it. Detect. Understand. Resolve. Prove.",
        featuresLabel: "Planned features",
        features: [
          "Detection of conversion leaks on websites",
          "Analysis of user journeys and friction points",
          "Lead reliability scoring",
          "Automated reports on technical issues",
          "Real-time monitoring of critical journeys",
        ],
        note: "Project in development, deployment planned for January 2027. It is not launched yet: no feature is presented as operational.",
      },
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}