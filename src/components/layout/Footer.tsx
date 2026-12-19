"use client";

import Link from "next/link";
import { ArrowUp, Github, Linkedin, Mail, MessageCircle, X } from "lucide-react";
import { useI18n } from "@/i18n/I18nContext";
import { profile, socials } from "@/data/profile";

const navIds = [
  "home",
  "about",
  "skills",
  "projects",
  "experience",
  "lab",
  "contact",
] as const;

const socialIcons: Record<string, React.ElementType> = {
  github: Github,
  linkedin: Linkedin,
  x: X,
};

export function Footer() {
  const { dict } = useI18n();
  const year = new Date().getFullYear();
  const configuredSocials = socials.filter((s) => s.href.length > 0);

  return (
    <footer className="border-t border-white/[0.07]">
      <div className="mx-auto max-w-6xl px-6 py-14 md:px-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="font-display text-xl font-semibold text-pearl">{profile.name}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-dim">
              {dict.footer.tagline}
            </p>
          </div>

          <nav aria-label={dict.footer.navigation} className="md:col-span-3">
            <h2 className="eyebrow mb-5">{dict.footer.navigation}</h2>
            <ul className="space-y-3">
              {navIds.map((id) => (
                <li key={id}>
                  <Link
                    href={`/#${id}`}
                    className="text-sm text-mist transition-colors hover:text-pearl"
                  >
                    {dict.nav[id]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <h2 className="eyebrow mb-5">{dict.nav.contact}</h2>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 break-all text-mist transition-colors hover:text-pearl"
                >
                  <Mail size={15} />
                  {profile.email}
                </a>
              </li>
              <li>
                <a
                  href={profile.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-mist transition-colors hover:text-pearl"
                >
                  <MessageCircle size={15} />
                  WhatsApp
                </a>
              </li>
            </ul>
            {configuredSocials.length > 0 && (
              <div className="mt-5 flex gap-3">
                {configuredSocials.map((s) => {
                  const Icon = socialIcons[s.id];
                  if (!Icon) return null;
                  return (
                    <a
                      key={s.id}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="grid h-9 w-9 place-items-center rounded-md border border-white/10 text-mist transition-colors hover:border-gold/60 hover:text-gold"
                    >
                      <Icon size={16} />
                    </a>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/[0.07] pt-6 text-xs text-dim md:flex-row md:items-center">
          <p>
            © {year} {profile.name}. {dict.footer.rights}
          </p>
          <p>{dict.footer.signature}</p>
          <a
            href="#home"
            aria-label={dict.a11y.backToTop}
            className="grid h-9 w-9 place-items-center rounded-md border border-white/10 text-mist transition-colors hover:border-gold/60 hover:text-gold"
          >
            <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}