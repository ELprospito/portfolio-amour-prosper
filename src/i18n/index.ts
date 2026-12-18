/**
 * Architecture i18n prête pour FR (par défaut) et EN.
 * Tous les textes du site passent par ce système — aucun texte "en dur" dans les composants.
 */

export type Locale = "fr" | "en";
export const defaultLocale: Locale = "fr";
export const locales: Locale[] = ["fr", "en"];

export const dictionary = {
  fr: {
    nav: {
      home: "Accueil",
      about: "À propos",
      skills: "Compétences",
      projects: "Projets",
      experience: "Parcours",
      lab: "Digital Lab",
      contact: "Contact",
    },
    intro: {
      loading: "Initialisation…",
      name: "ALAGBO Amour Prosper",
      tagline: "ELprospito",
      skip: "Passer",
    },
    hero: {
      headline: "Je transforme les idées en produits numériques.",
      subhead: "Étudiant en deuxième année de Licence en Intelligence artificielle à IPNET Institute of Technology, je conçois des applications, explore les nouvelles technologies et développe mes propres produits numériques.",
      availability: "Étudiant en IA · Créateur de projets",
      ctaProjects: "Explorer mes projets",
      ctaContact: "Me contacter",
      scrollHint: "Faire défiler",
    },
    about: {
      title: "À propos",
      subtitle: "Construire aujourd'hui les solutions de demain.",
      singleProject: "projet personnel",
      multipleProjects: "projets personnels",
      technologies: "technologies utilisées",
      domains: "domaines explorés",
      philosophy: "Ma philosophie",
      philosophyDesc:
        "Apprendre, imaginer, construire et transformer les idées en solutions concrètes.",
      description: [
        "Je suis ALAGBO Amour Prosper, étudiant en informatique et passionné par le développement et l'innovation technologique.",
        "J'aime partir d'une idée, réfléchir à sa conception, développer une solution et la transformer progressivement en un produit utilisable.",
        "À travers mes projets personnels, j'explore le développement web, les plateformes SaaS, l'intelligence artificielle et l'automatisation.",
        "Mon objectif est de continuer à apprendre, expérimenter et construire des produits numériques utiles.",
      ],
      stats: {
        label: "Indicateurs",
      },
    },
    skills: {
      title: "Compétences",
      subtitle: "Outils, langages et domaines que je maîtrise",
      categories: {
        frontend: "Développement Frontend",
        backend: "Développement Backend & API",
        ai: "Intelligence Artificielle",
        saas: "Création SaaS & Produits numériques",
        automation: "Automatisation & Scripting",
        devops: "Déploiement & Infrastructure",
      },
      items: {
        html: { name: "HTML5", desc: "Sémantique, accessibilité, SEO" },
        css: { name: "CSS3 / Tailwind", desc: "Design systems, animations, responsive" },
        js: { name: "JavaScript / TypeScript", desc: "ESNext, patterns modernes, type-safety" },
        react: { name: "React / Next.js", desc: "App Router, RSC, performance" },
        python: { name: "Python", desc: "Automatisation, data, backends IA" },
        php: { name: "PHP / Laravel", desc: "API robustes, architecture modulaire" },
        node: { name: "Node.js", desc: "Services haute performance, workers" },
        ai: { name: "IA / LLMs", desc: "RAG, agents, fine-tuning, prompts" },
        automation: { name: "Automatisation", desc: "Workflows, CI/CD, scripting" },
        saas: { name: "Création SaaS", desc: "De l'idée au MRR : auth, billing, multi-tenant" },
        deploy: { name: "Déploiement", desc: "Vercel, Docker, K8s, serverless, edge" },
      },
    },
    projects: {
      title: "Projets",
      subtitle: "Produits conçus, développés et déployés",
      cta: "Découvrir le projet",
      demo: "Voir la démo",
      description: "Description détaillée",
      comingSoon: "Détails bientôt disponibles",
      notFound: "Projet non trouvé",
      featured: [
        {
          id: "cvgen",
          name: "CVGen",
          tagline: "Générateur intelligent de CV et lettres de motivation optimisés ATS",
          description:
            "Application SaaS complète : génération de CV/lettres par IA, optimisation mots-clés ATS, templates professionnels, export PDF, authentification, facturation Stripe. Stack : Next.js, React, TypeScript, Prisma, PostgreSQL, OpenAI, Tailwind, Vercel.",
          tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "OpenAI", "Stripe", "Tailwind"],
          link: "https://cv-generator-gray-nine.vercel.app/",
        },
        {
          id: "leadproof",
          name: "LeadProof",
          tagline: "Plateforme de fiabilité du parcours des prospects sur les sites web",
          description:
            "Outil B2B qui audite, trace et certifie le parcours utilisateur sur un site — détection de fuites, heatmaps, replay de sessions, scoring de fiabilité, rapports automatisés. Stack : Next.js, React, TypeScript, WebSockets, Canvas/WebGL, PostgreSQL, Vercel.",
          tech: ["Next.js", "TypeScript", "WebSockets", "Canvas", "PostgreSQL", "Vercel"],
          link: "",
        },
        {
          id: "cvgen-video",
          name: "CVGen Video Tool",
          tagline: "Pipeline de création de vidéos d'actualités tech avec IA",
          description:
            "Workflow automatisé : veille tech → résumé IA → script → voix off (TTS) → montage vidéo → publication multi-plateformes. Orchestration par files d'attente, modèles de diffusion, API vidéo. Stack : Python, FastAPI, FFmpeg, Whisper, ElevenLabs, Celery, Redis, Docker.",
          tech: ["Python", "FastAPI", "FFmpeg", "Whisper", "ElevenLabs", "Celery", "Redis", "Docker"],
          link: "",
        },
        {
          id: "recoverflow",
          name: "Recoverflow",
          tagline: "Expérience réelle — informations complémentaires à ajouter.",
          description:
            "Recherche des informations disponibles dans les fichiers et ressources du projet pour constituer la fiche complète.",
          tech: [],
          link: "",
        },
        {
          id: "chronos",
          name: "Chronos",
          tagline: "Expérience réelle — informations complémentaires à ajouter.",
          description:
            "Analyse des informations disponibles dans les fichiers et ressources du projet pour constituer la fiche complète.",
          tech: [],
          link: "",
        },
      ],
    },
    experience: {
      title: "Parcours",
      subtitle: "Étapes clés, apprentissages et réalisations",
      timeline: [
        {
          year: "2027 (prévu)",
          title: "LeadProof — Développement du produit",
          role: "Projet SaaS en développement",
          description: "Conception d'une plateforme destinée à aider les entreprises à détecter les problèmes techniques qui empêchent leurs sites de recevoir correctement les demandes commerciales. Déploiement envisagé en janvier 2027.",
        },
        {
          year: "Juillet 2026",
          title: "CVGen — Générateur de CV IA",
          role: "Créateur & Développeur",
          description: "Création et déploiement d'une plateforme de génération de CV et de lettres de motivation assistée par intelligence artificielle, avec une attention particulière à la compatibilité ATS.",
        },
        {
          year: "Avril 2026",
          title: "RecoverFlow",
          role: "Créateur de projet",
          description: "Développement d'un projet autour de la récupération des paiements échoués et de l'automatisation des relances.",
        },
        {
          year: "Mars 2026",
          title: "Chronos — Analyse du littoral",
          role: "Créateur & Développeur",
          description: "Développement d'une application Python et Streamlit exploitant les images satellitaires Sentinel-2 pour analyser les contours du littoral et produire des visualisations géospatiales.",
        },
        {
          year: "En cours",
          title: "Licence 2 en Intelligence artificielle",
          role: "Étudiant — IPNET Institute of Technology",
          description: "Formation en intelligence artificielle, programmation et conception de solutions technologiques.",
        },
      ],
    },
    lab: {
      title: "ELPROSPITO DIGITAL LAB",
      subtitle: "Explorations visuelles, interactions 3D, démos IA",
      experiments: [
        {
          id: "particles",
          name: "Champ de particules",
          description: "Champ de particules animé en Canvas 2D, avec connexions lumineuses et interaction avec le curseur.",
        },
        {
          id: "grid3d",
          name: "Grille 3D déformable",
          description: "Composition géométrique 3D animée en CSS et Framer Motion.",
        },
        {
          id: "ai-demo",
          name: "Démo IA locale",
          description: "Mini-démo interactive à réponses prédéfinies autour du développement et de la technologie.",
        },
      ],
      comingSoon: "D'autres expériences arrivent…",
    },
    contact: {
      title: "Contact",
      subtitle: "Discutons de votre projet",
      description:
        "Vous avez une idée, un projet ou une opportunité ? Je suis ouvert aux collaborations, missions freelance, partenariats ou simples échanges.",
      form: {
        name: "Votre nom",
        email: "Votre e-mail",
        subject: "Sujet",
        message: "Votre message",
        send: "Envoyer",
        sending: "Envoi…",
        success: "Message envoyé ! Je vous répondrai sous peu.",
        error: "Une erreur est survenue. Réessayez ou écrivez-moi directement.",
        validation: {
          nameRequired: "Le nom est requis",
          emailRequired: "L'e-mail est requis",
          emailInvalid: "Format d'e-mail invalide",
          subjectRequired: "Le sujet est requis",
          messageRequired: "Le message est requis",
          messageMin: "Le message doit contenir au moins 20 caractères",
        },
      },
      email: {
        label: "Mon e-mail",
        copy: "Copier",
        copied: "Copié !",
        copyLabel: "Copier l'adresse e-mail",
        copiedLabel: "Copié",
      },
      socials: "Retrouvez-moi aussi sur :",
    },
    footer: {
      rights: "Tous droits réservés.",
      madeWith: "Construit avec",
      by: "par",
      signature: "Built with curiosity, creativity & technology.",
    },
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      skills: "Skills",
      projects: "Projects",
      experience: "Experience",
      lab: "Digital Lab",
      contact: "Contact",
    },
    intro: {
      loading: "Initializing…",
      name: "ALAGBO Amour Prosper",
      tagline: "ELprospito",
      skip: "Skip",
    },
    hero: {
      headline: "I turn ideas into digital products.",
      subhead: "Second-year Artificial Intelligence student at IPNET Institute of Technology. I build applications, explore emerging technologies and develop my own digital products.",
      availability: "AI Student · Digital Product Builder",
      ctaProjects: "Explore Projects",
      ctaContact: "Get in Touch",
      scrollHint: "Scroll",
    },
    about: {
      title: "About",
      subtitle: "Building tomorrow's solutions today.",
      singleProject: "personal project",
      multipleProjects: "personal projects",
      technologies: "technologies used",
      domains: "areas explored",
      philosophy: "My philosophy",
      philosophyDesc:
        "Learn, imagine, build and transform ideas into concrete solutions.",
      description: [
        "I'm ALAGBO Amour Prosper, a computer science student passionate about development and technological innovation.",
        "I like to start from an idea, think about its design, develop a solution and progressively turn it into a usable product.",
        "Through my personal projects, I explore web development, SaaS platforms, artificial intelligence and automation.",
        "My goal is to keep learning, experimenting and building useful digital products.",
      ],
      stats: {
        label: "Indicators",
      },
    },
    skills: {
      title: "Skills",
      subtitle: "Tools, languages and domains I master",
      categories: {
        frontend: "Frontend Development",
        backend: "Backend Development & API",
        ai: "Artificial Intelligence",
        saas: "SaaS & Digital Products",
        automation: "Automation & Scripting",
        devops: "Deployment & Infrastructure",
      },
      items: {
        html: { name: "HTML5", desc: "Semantics, accessibility, SEO" },
        css: { name: "CSS3 / Tailwind", desc: "Design systems, animations, responsive" },
        js: { name: "JavaScript / TypeScript", desc: "ESNext, modern patterns, type-safety" },
        react: { name: "React / Next.js", desc: "App Router, RSC, performance" },
        python: { name: "Python", desc: "Automation, data, AI backends" },
        php: { name: "PHP / Laravel", desc: "Robust APIs, modular architecture" },
        node: { name: "Node.js", desc: "High-perf services, workers" },
        ai: { name: "AI / LLMs", desc: "RAG, agents, fine-tuning, prompts" },
        automation: { name: "Automation", desc: "Workflows, CI/CD, scripting" },
        saas: { name: "SaaS Building", desc: "From idea to MRR: auth, billing, multi-tenant" },
        deploy: { name: "Deployment", desc: "Vercel, Docker, K8s, serverless, edge" },
      },
    },
    projects: {
      title: "Projects",
      subtitle: "Products designed, developed and deployed",
      cta: "View Project",
      demo: "View Demo",
      description: "Detailed Description",
      comingSoon: "Details coming soon",
      notFound: "Project not found",
      featured: [
        {
          id: "cvgen",
          name: "CVGen",
          tagline: "AI-powered CV & cover letter generator optimized for ATS",
          description:
            "Full SaaS: AI-generated CVs/letters, ATS keyword optimization, professional templates, PDF export, auth, Stripe billing. Stack: Next.js, React, TypeScript, Prisma, PostgreSQL, OpenAI, Tailwind, Vercel.",
          tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "OpenAI", "Stripe", "Tailwind"],
          link: "https://cv-generator-gray-nine.vercel.app/",
        },
        {
          id: "leadproof",
          name: "LeadProof",
          tagline: "Platform for verifying prospect journeys on websites",
          description:
            "B2B tool that audits, tracks and certifies user journeys — leak detection, heatmaps, session replay, reliability scoring, automated reports. Stack: Next.js, React, TypeScript, WebSockets, Canvas/WebGL, PostgreSQL, Vercel.",
          tech: ["Next.js", "TypeScript", "WebSockets", "Canvas", "PostgreSQL", "Vercel"],
          link: "",
        },
        {
          id: "cvgen-video",
          name: "CVGen Video Tool",
          tagline: "AI-powered tech news video creation pipeline",
          description:
            "Automated workflow: tech watch → AI summary → script → TTS voiceover → video editing → multi-platform publishing. Queue orchestration, diffusion models, video APIs. Stack: Python, FastAPI, FFmpeg, Whisper, ElevenLabs, Celery, Redis, Docker.",
          tech: ["Python", "FastAPI", "FFmpeg", "Whisper", "ElevenLabs", "Celery", "Redis", "Docker"],
          link: "",
        },
        {
          id: "recoverflow",
          name: "Recoverflow",
          tagline: "Real project — additional info to be added.",
          description:
            "Searching available information in project files and resources to build the complete profile.",
          tech: [],
          link: "",
        },
        {
          id: "chronos",
          name: "Chronos",
          tagline: "Real project — additional info to be added.",
          description:
            "Analyzing available information in project files and resources to build the complete profile.",
          tech: [],
          link: "",
        },
      ],
    },
    experience: {
      title: "Experience",
      subtitle: "Key milestones, learnings and achievements",
      timeline: [
        {
          year: "2027 (planned)",
          title: "LeadProof — Product development",
          role: "SaaS project in development",
          description: "Designing a platform to help businesses detect technical issues that prevent websites from reliably collecting commercial inquiries. Deployment planned for January 2027.",
        },
        {
          year: "July 2026",
          title: "CVGen — AI CV Generator",
          role: "Creator & Developer",
          description: "Created and deployed an AI-assisted CV and cover letter generation platform, with a focus on ATS compatibility.",
        },
        {
          year: "April 2026",
          title: "RecoverFlow",
          role: "Project Creator",
          description: "Development of a project focused on failed payment recovery and automated follow-ups.",
        },
        {
          year: "March 2026",
          title: "Chronos — Coastal analysis",
          role: "Creator & Developer",
          description: "Developed a Python and Streamlit application using Sentinel-2 satellite imagery to analyze coastlines and produce geospatial visualizations.",
        },
        {
          year: "Ongoing",
          title: "Second-year Bachelor's degree in Artificial Intelligence",
          role: "Student — IPNET Institute of Technology",
          description: "Studies focused on artificial intelligence, programming and the design of technological solutions.",
        },
      ],
    },
    lab: {
      title: "ELPROSPITO DIGITAL LAB",
      subtitle: "Visual explorations, 3D interactions, AI demos",
      experiments: [
        {
          id: "particles",
          name: "Particle Field",
          description: "Animated Canvas 2D particle field with glowing connections and cursor interaction.",
        },
        {
          id: "grid3d",
          name: "Deformable 3D Grid",
          description: "Animated 3D geometric composition built with CSS and Framer Motion.",
        },
        {
          id: "ai-demo",
          name: "Local AI Demo",
          description: "Interactive demo with predefined answers about development and technology.",
        },
      ],
      comingSoon: "More experiments coming…",
    },
    contact: {
      title: "Contact",
      subtitle: "Let's discuss your project",
      description:
        "Have an idea, a project or an opportunity? I'm open to collaborations, freelance missions, partnerships or simple conversations.",
      form: {
        name: "Your name",
        email: "Your email",
        subject: "Subject",
        message: "Your message",
        send: "Send",
        sending: "Sending…",
        success: "Message sent! I'll get back to you shortly.",
        error: "An error occurred. Please try again or email me directly.",
        validation: {
          nameRequired: "Name is required",
          emailRequired: "Email is required",
          emailInvalid: "Invalid email format",
          subjectRequired: "Subject is required",
          messageRequired: "Message is required",
          messageMin: "Message must be at least 20 characters",
        },
      },
      email: {
        label: "My email",
        copy: "Copy",
        copied: "Copied!",
        copyLabel: "Copy the email address",
        copiedLabel: "Copied",
      },
      socials: "Find me also on:",
    },
    footer: {
      rights: "All rights reserved.",
      madeWith: "Built with",
      by: "by",
      signature: "Built with curiosity, creativity & technology.",
    },
  },
} as const;

export function getDictionary(locale: Locale) {
  return dictionary[locale];
}




