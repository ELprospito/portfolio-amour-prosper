/**
 * Données centralisées des projets officiels.
 * L'ajout d'un projet = ajout d'un objet ici — aucun composant visuel à modifier.
 * Ordre : plus récent au plus ancien (grille principale).
 * Timeline : chronologique (mars 2026 → janvier 2027).
 */

export type ProjectCategory =
  | "SaaS"
  | "Intelligence artificielle"
  | "Développement web"
  | "Automatisation"
  | "Géospatiale"
  | "Fintech"
  | "Website Reliability"
  | "Expérimental";

export interface Project {
  id: string;
  name: string;
  slug: string;
  description: string;
  longDescription: string;
  category: ProjectCategory;
  categories: ProjectCategory[];
  technologies: string[];
  status: "En ligne" | "En développement" | "Expérimental" | "Landing page publique";
  demoUrl?: string;
  githubUrl?: string;
  year: string;
  featured: boolean;
  featuredNumber?: number;
  illustration?: string; // chemin ou URL vers visuel
}

/**
 * Données officielles — telles que confirmées.
 * Ne pas modifier ces descriptions par des génériques.
 */

export const projects: Project[] = [
  {
    id: "chronos",
    name: "Chronos",
    slug: "chronos",
    description:
      "Application d'analyse géospatiale qui exploite les images satellitaires Sentinel-2 pour observer les évolutions du littoral.",
    longDescription:
      "Chronos est une application développée en Python avec Streamlit, qui exploite les images satellitaires Sentinel-2 pour analyser et observer les évolutions du littoral. Elle transforme les images satellitaires en informations géographiques exploitables afin de faciliter l'observation et l'analyse des contours du littoral.\n\nFonctionnalités clés :\n- Exploitation des bandes satellitaires Sentinel-2 B03 (vert) et B08 (proche infrarouge)\n- Analyse et détection des contours géographiques du littoral\n- Mesure de longueurs de côtes en kilomètres\n- Visualisations cartographiques interactives\n- Présentation de résultats géospatiaux structurés\n\nRésultats obtenus (exemple) :\n- 27 contours détectés d'au moins 0,3 km\n- 13,05 km pour le contour principal\n- 29,15 km de longueur totale mesurée",
    category: "Géospatiale",
    categories: ["Géospatiale", "Intelligence artificielle"],
    technologies: ["Python", "Streamlit", "Sentinel-2", "analyse géospatiale", "traitement de données satellitaires"],
    status: "En ligne",
    demoUrl: "https://chronos-yv8mtvc4zrvvyn76s4ahxf.streamlit.app/",
    year: "Mars 2026",
    featured: true,
    featuredNumber: 1,
    illustration: "/images/projects/chronos-thumb.svg",
  },
  {
    id: "recoverflow",
    name: "RecoverFlow",
    slug: "recoverflow",
    description:
      "Solution SaaS de récupération automatique des paiements échoués avec détection des échecs, relances automatiques et suivi des paiements récupérés.",
    longDescription:
      "RecoverFlow est un projet de solution SaaS destiné à aider les entreprises à récupérer les paiements échoués grâce à des mécanismes de relance automatisés.\n\nConcept et fonctionnalités travaillées :\n- Détection des paiements échoués sur Stripe\n- Relances automatiques avec séquences de rappels programmées\n- Emails de récupération personnalisés\n- Suivi des paiements récupérés en temps réel\n- Intégration Stripe envisagée ou travaillée selon l'état réel du produit\n\nPrésentation distincte :\n- Landing page publique disponible depuis avril 2026 à l'URL https://proe5545-del.github.io/recoverflow-landing/\n- Niveau réel d'avancement : landing page déployée, développement produit en cours\n- Le produit n'est pas encore lancé en tant que solution complète",
    category: "SaaS",
    categories: ["SaaS", "Fintech", "Automatisation"],
    technologies: ["Stripe", "Next.js", "TypeScript", "Vercel"],
    status: "Landing page publique",
    demoUrl: "https://proe5545-del.github.io/recoverflow-landing/",
    year: "Avril 2026",
    featured: true,
    featuredNumber: 2,
    illustration: "/images/projects/recoverflow-thumb.svg",
  },
  {
    id: "cvgen",
    name: "CVGen",
    slug: "cvgen",
    description:
      "Plateforme de génération de CV et de lettres de motivation assistée par intelligence artificielle.",
    longDescription:
      "CVGen est une plateforme de génération de CV et de lettres de motivation assistée par intelligence artificielle.\n\nFonctionnalités travaillées :\n- Génération de CV assistée par IA\n- Génération de lettres de motivation personnalisées\n- Score ATS (Applicant Tracking System) avec analyse de compatibilité\n- Optimisation des CV pour les systèmes de suivi des candidatures\n- Coach carrière avec suggestions de contenu\n- Plusieurs modèles de CV professionnels\n- Portfolio partageable en ligne\n- Export PDF et formats standards\n\nTechnologies connues :\n- Développement web (Next.js, React)\n- API et intégrations\n- Supabase (base de données, authentification)\n- Vercel (déploiement)",
    category: "SaaS",
    categories: ["SaaS", "Intelligence artificielle"],
    technologies: ["Développement web", "API", "Supabase", "Vercel"],
    status: "En ligne",
    demoUrl: "https://cv-generator-gray-nine.vercel.app/",
    year: "Juillet 2026",
    featured: true,
    featuredNumber: 3,
    illustration: "/images/projects/cvgen-thumb.svg",
  },
  {
    id: "cvgen-video",
    name: "CVGen Video Tool",
    slug: "cvgen-video",
    description:
      "Outil personnel de création et de montage automatisés de vidéos d'actualités technologiques pour YouTube et TikTok, grâce à l'intelligence artificielle.",
    longDescription:
      "CVGen Video Tool est mon outil personnel de création et de montage automatisés de vidéos d'actualités technologiques pour YouTube et TikTok, grâce à l'intelligence artificielle.\n\nFonctionnalités :\n- Sélection de sujets technologiques\n- Génération de scripts à partir de faits vérifiés\n- Traitement et structuration des informations\n- Génération de voix (Piper TTS)\n- Création de visuels IA (models Gemini / pollinations)\n- Montage vidéo automatisé (FFmpeg pipeline)\n- Ajout de musique et d'effets sonores\n- Production de vidéos courtes (vertical 9:16 pour TikTok/Shorts/Reels)\n- Interface en ligne de commande (CLI)\n- Exécution locale uniquement — aucune démonstration publique pour le moment\n\nTechnologies connues :\n- Python\n- Gemini (API Google Generative AI)\n- Piper TTS (voix off de qualité)\n- Automatisation et scripts workflow\n- Traitement vidéo (FFmpeg)\n- Sélection et téléchargement de médias\n\nNote : Le dossier local du projet est cvgen-video-tool. Statut : outil personnel fonctionnant en local, aucune démonstration publique actuellement.",
    category: "Automatisation",
    categories: ["Automatisation", "Intelligence artificielle"],
    technologies: ["Python", "Gemini", "Piper TTS", "Automatisation", "Traitement vidéo"],
    status: "Expérimental",
    demoUrl: undefined,
    year: "Septembre 2026",
    featured: true,
    featuredNumber: 4,
    illustration: "/images/projects/cvgen-video-thumb.svg",
  },
  {
    id: "leadproof",
    name: "LeadProof",
    slug: "leadproof",
    description:
      "Website Lead Journey Reliability Platform. Aide les entreprises à éviter de perdre des demandes commerciales à cause de problèmes techniques sur leurs sites Internet.",
    longDescription:
      "LeadProof est une plateforme de fiabilité du parcours des prospects sur les sites Internet.\n\nSa mission est d'aider les entreprises à détecter, comprendre et résoudre les problèmes techniques qui peuvent faire perdre des demandes commerciales. La plateforme propose :\n- Détection des fuites de conversion sur les sites web\n- Analyse des parcours utilisateur et des points de friction\n- Scoring de fiabilité des leads\n- Rapports automatisés des difficultés techniques\n- Surveillance en temps réel des parcours critiques\n\nPositionnement :\n- Website Lead Journey Reliability Platform\n- Signature : Detect. Understand. Resolve. Prove.\n- Statut : En développement\n- Déploiement prévu : janvier 2027\n\nLe projet n'est pas encore lancé. Aucune fonctionnalité n'est présentée comme opérationnelle.",
    category: "SaaS",
    categories: ["SaaS", "Website Reliability"],
    technologies: ["Next.js", "TypeScript", "WebSockets", "Canvas/WebGL", "PostgreSQL", "Vercel"],
    status: "En développement",
    demoUrl: undefined,
    year: "Janvier 2027 (prévu)",
    featured: true,
    featuredNumber: 5,
    illustration: "/images/projects/leadproof-thumb.svg",
  },
];

export function getProjectById(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

