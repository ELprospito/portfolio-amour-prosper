import type { Project } from "@/data/projects";

/** Lie le statut (français) des projets à la clé du dictionnaire. */
export const statusKeys = {
  "En ligne": "online",
  "En développement": "development",
  "Expérimental": "experimental",
  "Landing page publique": "landing",
} as const satisfies Record<Project["status"], string>;