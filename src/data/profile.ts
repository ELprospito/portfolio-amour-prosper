/**
 * Configuration centrale des informations personnelles.
 * Toute la donnée personnelle du portfolio vit ici — un seul fichier à modifier.
 */

export interface SocialLink {
  id: string;
  label: string;
  href: string;
}

export interface Profile {
  name: "ALAGBO Amour Prosper";
  pseudo: "ELprospito";
  fullName: "ALAGBO Amour Prosper";
  role: "Développeur Web & Créateur de produits numériques";
  tagline: "Étudiant en informatique et créateur de solutions numériques.";
  location: "Togo";
  phone: "+228 72 22 05 32"; // Pour WhatsApp uniquement, jamais affiché en clair
  whatsapp: "https://wa.me/22872220532";
  email: "alagboprosper11@gmail.com";
  bio: [
    "Je suis ALAGBO Amour Prosper, étudiant en informatique et passionné par le développement et l'innovation technologique.",
    "J'aime partir d'une idée, réfléchir à sa conception, développer une solution et la transformer progressivement en un produit utilisable.",
    "À travers mes projets personnels, j'explore le développement web, les plateformes SaaS, l'intelligence artificielle et l'automatisation.",
    "Mon objectif est de continuer à apprendre, expérimenter et construire des produits numériques utiles.",
  ];
  interests: [
    "Développement web",
    "Plateformes SaaS",
    "Intelligence artificielle",
    "Automatisation",
    "Analyse géospatiale",
  ];
  philosophy: "Apprendre, construire, expérimenter et transformer les idées en solutions concrètes.";
}

export const profile: Profile = {
  name: "ALAGBO Amour Prosper",
  pseudo: "ELprospito",
  fullName: "ALAGBO Amour Prosper",
  role: "Développeur Web & Créateur de produits numériques",
  tagline: "Étudiant en informatique et créateur de solutions numériques.",
  location: "Togo",
  phone: "+228 72 22 05 32",
  whatsapp: "https://wa.me/22872220532",
  email: "alagboprosper11@gmail.com",
  bio: [
    "Je suis ALAGBO Amour Prosper, étudiant en informatique et passionné par le développement et l'innovation technologique.",
    "J'aime partir d'une idée, réfléchir à sa conception, développer une solution et la transformer progressivement en un produit utilisable.",
    "À travers mes projets personnels, j'explore le développement web, les plateformes SaaS, l'intelligence artificielle et l'automatisation.",
    "Mon objectif est de continuer à apprendre, expérimenter et construire des produits numériques utiles.",
  ],
  interests: [
    "Développement web",
    "Plateformes SaaS",
    "Intelligence artificielle",
    "Automatisation",
    "Analyse géospatiale",
  ],
  philosophy: "Apprendre, construire, expérimenter et transformer les idées en solutions concrètes.",
};

export const socials: SocialLink[] = [
  { id: "github", label: "GitHub", href: "" },
  { id: "linkedin", label: "LinkedIn", href: "" },
  { id: "x", label: "X (Twitter)", href: "" },
];
