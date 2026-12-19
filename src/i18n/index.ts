/**
 * i18n FR (par défaut) / EN.
 * Tous les textes du site passent par ce dictionnaire.
 */

export type Locale = "fr" | "en";
export const defaultLocale: Locale = "fr";
export const locales: Locale[] = ["fr", "en"];

export const dictionary = {
  fr: {
    a11y: {
      mainNav: "Navigation principale",
      openMenu: "Ouvrir le menu",
      closeMenu: "Fermer le menu",
      language: "Langue",
      backToTop: "Retour en haut",
      home: "Accueil — ALAGBO Amour Prosper",
    },
    nav: {
      home: "Accueil",
      about: "À propos",
      skills: "Compétences",
      projects: "Projets",
      experience: "Parcours",
      lab: "Digital Lab",
      contact: "Contact",
    },
    assistant: {
      label: "Assistant IA · posez votre question",
    },
    hero: {
      headline: "Je transforme les idées en produits numériques.",
      subhead:
        "Étudiant en deuxième année de Licence en Intelligence artificielle à IPNET Institute of Technology, je conçois des applications, explore les nouvelles technologies et développe mes propres produits numériques.",
      badge: "Développeur · Créateur de produits numériques",
      ctaProjects: "Explorer mes projets",
      ctaContact: "Me contacter",
      currently: "En ce moment",
    },
    status: {
      online: "En ligne",
      landing: "Landing page publique",
      experimental: "Expérimental",
      development: "En développement",
    },
    about: {
      title: "À propos",
      subtitle: "Un étudiant qui construit ses propres produits.",
      description: [
        "Je suis ALAGBO Amour Prosper, alias ELprospito. Étudiant en deuxième année de Licence en Intelligence artificielle à IPNET Institute of Technology, je construis des produits numériques en parallèle de mes études.",
        "J'aime partir d'une idée, réfléchir à sa conception, développer une solution et la transformer progressivement en un produit utilisable.",
        "Les projets présentés ici commencent en mars 2026 avec Chronos, une application d'analyse du littoral à partir d'images satellitaires. Ils se poursuivent avec des produits web : CVGen, RecoverFlow, un outil d'automatisation de vidéos, et LeadProof, actuellement en développement.",
        "Chaque projet indique son statut réel : en ligne, landing page, expérimental ou en développement. Mon objectif est de continuer à apprendre et de construire mes propres produits.",
      ],
      education: "Formation",
      educationValue: "Licence 2 · Intelligence artificielle",
      school: "École",
      schoolValue: "IPNET Institute of Technology",
      projectsLabel: "projets présentés",
      onlineLabel: "en ligne",
      philosophy: "Ma philosophie",
      philosophyDesc:
        "Apprendre, imaginer, construire et transformer les idées en solutions concrètes.",
      interestsLabel: "Centres d'intérêt",
      interests: [
        "Développement web",
        "Plateformes SaaS",
        "Intelligence artificielle",
        "Automatisation",
        "Analyse géospatiale",
      ],
    },
    skills: {
      title: "Compétences",
      subtitle: "Les technologies que j'utilise dans mes projets",
      note: "Chaque technologie est associée aux projets où je l'ai réellement utilisée.",
    },
    projects: {
      title: "Projets",
      subtitle: "Produits conçus, développés et déployés",
      cta: "Découvrir le projet",
      demo: "Voir la démo",
      description: "Description détaillée",
      comingSoon: "D'autres projets arrivent…",
      notFound: "Projet non trouvé",
    },
    experience: {
      title: "Parcours",
      subtitle: "Étapes clés, apprentissages et réalisations",
      timeline: [
        {
          year: "2027 (prévu)",
          title: "LeadProof — Développement du produit",
          role: "Projet SaaS en développement",
          description:
            "Conception d'une plateforme destinée à aider les entreprises à détecter les problèmes techniques qui empêchent leurs sites de recevoir correctement les demandes commerciales. Déploiement envisagé en janvier 2027.",
        },
        {
          year: "Septembre 2026",
          title: "CVGen Video Tool",
          role: "Créateur & Développeur",
          description:
            "Outil personnel en ligne de commande, exécuté en local, qui automatise la création de vidéos courtes d'actualités technologiques.",
        },
        {
          year: "Juillet 2026",
          title: "CVGen — Générateur de CV IA",
          role: "Créateur & Développeur",
          description:
            "Création et déploiement d'une plateforme de génération de CV et de lettres de motivation assistée par intelligence artificielle, avec une attention particulière à la compatibilité ATS.",
        },
        {
          year: "Avril 2026",
          title: "RecoverFlow",
          role: "Créateur de projet",
          description:
            "Développement d'un projet autour de la récupération des paiements échoués et de l'automatisation des relances.",
        },
        {
          year: "Mars 2026",
          title: "Chronos — Analyse du littoral",
          role: "Créateur & Développeur",
          description:
            "Développement d'une application Python et Streamlit exploitant les images satellitaires Sentinel-2 pour analyser les contours du littoral et produire des visualisations géospatiales.",
        },
        {
          year: "En cours",
          title: "Licence 2 en Intelligence artificielle",
          role: "Étudiant — IPNET Institute of Technology",
          description:
            "Formation en intelligence artificielle, programmation et conception de solutions technologiques.",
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
          description:
            "Champ de particules animé en Canvas 2D, avec connexions lumineuses et interaction avec le curseur.",
        },
        {
          id: "grid3d",
          name: "Grille 3D déformable",
          description: "Composition géométrique 3D animée en CSS et Framer Motion.",
        },
        {
          id: "ai-demo",
          name: "Démo IA locale",
          description:
            "Mini-démo interactive à réponses prédéfinies autour du développement et de la technologie.",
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
      tagline:
        "Étudiant en intelligence artificielle, développeur et créateur de produits numériques.",
      navigation: "Navigation",
      rights: "Tous droits réservés.",
      madeWith: "Construit avec",
      by: "par",
      signature: "Conçu et développé par ELprospito.",
    },
  },
  en: {
    a11y: {
      mainNav: "Main navigation",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      language: "Language",
      backToTop: "Back to top",
      home: "Home — ALAGBO Amour Prosper",
    },
    nav: {
      home: "Home",
      about: "About",
      skills: "Skills",
      projects: "Projects",
      experience: "Experience",
      lab: "Digital Lab",
      contact: "Contact",
    },
    assistant: {
      label: "AI assistant · ask a question",
    },
    hero: {
      headline: "I turn ideas into digital products.",
      subhead:
        "Second-year Artificial Intelligence student at IPNET Institute of Technology. I build applications, explore emerging technologies and develop my own digital products.",
      badge: "Developer · Digital product builder",
      ctaProjects: "Explore my projects",
      ctaContact: "Get in touch",
      currently: "Right now",
    },
    status: {
      online: "Live",
      landing: "Public landing page",
      experimental: "Experimental",
      development: "In development",
    },
    about: {
      title: "About",
      subtitle: "A student building his own products.",
      description: [
        "I'm ALAGBO Amour Prosper, also known as ELprospito. I'm a second-year Artificial Intelligence student at IPNET Institute of Technology, and I build digital products alongside my studies.",
        "I like to start from an idea, think through its design, develop a solution and progressively turn it into a usable product.",
        "The projects shown here start in March 2026 with Chronos, a coastline analysis application built on satellite imagery. They continue with web products: CVGen, RecoverFlow, a video automation tool, and LeadProof, currently in development.",
        "Each project shows its real status: live, landing page, experimental or in development. My goal is to keep learning and to build my own products.",
      ],
      education: "Studies",
      educationValue: "Bachelor's year 2 · Artificial Intelligence",
      school: "School",
      schoolValue: "IPNET Institute of Technology",
      projectsLabel: "projects shown",
      onlineLabel: "live",
      philosophy: "My philosophy",
      philosophyDesc:
        "Learn, imagine, build and turn ideas into concrete solutions.",
      interestsLabel: "Interests",
      interests: [
        "Web development",
        "SaaS platforms",
        "Artificial intelligence",
        "Automation",
        "Geospatial analysis",
      ],
    },
    skills: {
      title: "Skills",
      subtitle: "The technologies I use across my projects",
      note: "Each technology is linked to the projects where I actually used it.",
    },
    projects: {
      title: "Projects",
      subtitle: "Products designed, built and shipped",
      cta: "View project",
      demo: "View demo",
      description: "Detailed description",
      comingSoon: "More projects coming…",
      notFound: "Project not found",
    },
    experience: {
      title: "Experience",
      subtitle: "Key milestones, learnings and achievements",
      timeline: [
        {
          year: "2027 (planned)",
          title: "LeadProof — Product development",
          role: "SaaS project in development",
          description:
            "Designing a platform that helps businesses detect the technical issues preventing their websites from reliably receiving commercial inquiries. Deployment planned for January 2027.",
        },
        {
          year: "September 2026",
          title: "CVGen Video Tool",
          role: "Creator & Developer",
          description:
            "Personal command-line tool, run locally, that automates the creation of short tech news videos.",
        },
        {
          year: "July 2026",
          title: "CVGen — AI CV Generator",
          role: "Creator & Developer",
          description:
            "Built and deployed an AI-assisted CV and cover letter generation platform, with a focus on ATS compatibility.",
        },
        {
          year: "April 2026",
          title: "RecoverFlow",
          role: "Project creator",
          description:
            "Development of a project focused on failed payment recovery and automated follow-ups.",
        },
        {
          year: "March 2026",
          title: "Chronos — Coastline analysis",
          role: "Creator & Developer",
          description:
            "Developed a Python and Streamlit application using Sentinel-2 satellite imagery to analyze coastlines and produce geospatial visualizations.",
        },
        {
          year: "Ongoing",
          title: "Bachelor's degree, year 2, in Artificial Intelligence",
          role: "Student — IPNET Institute of Technology",
          description:
            "Studies focused on artificial intelligence, programming and the design of technological solutions.",
        },
      ],
    },
    lab: {
      title: "ELPROSPITO DIGITAL LAB",
      subtitle: "Visual explorations, 3D interactions, AI demos",
      experiments: [
        {
          id: "particles",
          name: "Particle field",
          description:
            "Animated Canvas 2D particle field with glowing connections and cursor interaction.",
        },
        {
          id: "grid3d",
          name: "Deformable 3D grid",
          description: "Animated 3D geometric composition built with CSS and Framer Motion.",
        },
        {
          id: "ai-demo",
          name: "Local AI demo",
          description:
            "Interactive demo with predefined answers about development and technology.",
        },
      ],
      comingSoon: "More experiments coming…",
    },
    contact: {
      title: "Contact",
      subtitle: "Let's discuss your project",
      description:
        "Have an idea, a project or an opportunity? I'm open to collaborations, freelance missions, partnerships or simply a conversation.",
      form: {
        name: "Your name",
        email: "Your email",
        subject: "Subject",
        message: "Your message",
        send: "Send",
        sending: "Sending…",
        success: "Message sent! I'll get back to you shortly.",
        error: "Something went wrong. Please try again or email me directly.",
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
      tagline:
        "Artificial intelligence student, developer and digital product builder.",
      navigation: "Navigation",
      rights: "All rights reserved.",
      madeWith: "Built with",
      by: "by",
      signature: "Designed and built by ELprospito.",
    },
  },
} as const;

export function getDictionary(locale: Locale) {
  return dictionary[locale];
}