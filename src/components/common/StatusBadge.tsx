"use client";

import { useI18n } from "@/i18n/I18nContext";
import { statusKeys } from "@/data/status";
import type { Project } from "@/data/projects";

const dots: Record<Project["status"], string> = {
  "En ligne": "bg-gold animate-pulse",
  "Landing page publique": "bg-gold",
  "Expérimental": "border border-gold bg-transparent",
  "En développement": "border border-mist bg-transparent",
};

export function StatusBadge({ status }: { status: Project["status"] }) {
  const { dict } = useI18n();
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1 text-xs text-mist">
      <span className={`h-1.5 w-1.5 rounded-full ${dots[status]}`} aria-hidden="true" />
      {dict.status[statusKeys[status]]}
    </span>
  );
}