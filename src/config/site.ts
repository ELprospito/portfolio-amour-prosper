/**
 * Configuration centrale du site.
 * Renseignez ici vos vraies informations : aucune valeur inventÃ©e n'est affichÃ©e.
 */

export const site = {
  name: "ALAGBO Amour Prosper",
  pseudo: "ELprospito",
  // âš ï¸ Renseignez votre vraie adresse e-mail ici (affichÃ©e dans Contact + copie).
  // Laissez vide tant que non configurÃ©e : le bloc e-mail reste masquÃ©.
  email: "alagboprosper11@gmail.com",

  // âš ï¸ Renseignez vos vrais profils sociaux (URL complÃ¨tes https://...).
  // Laissez vide pour masquer un lien â€” aucun lien fictif n'est affichÃ©.
  socials: [
    { id: "github", label: "GitHub", href: "" },
    { id: "linkedin", label: "LinkedIn", href: "" },
    { id: "x", label: "X (Twitter)", href: "" },
  ],

  // URL publique â€” surchargÃ©e par NEXT_PUBLIC_SITE_URL en production.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;

export type SocialId = (typeof site.socials)[number]["id"];
export const configuredSocials = site.socials.filter((s) => s.href.length > 0);

