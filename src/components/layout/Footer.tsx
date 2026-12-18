"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Github, Linkedin, X, Mail, ArrowUp } from "lucide-react";
import { useI18n } from "@/i18n/I18nContext";
import { profile } from "@/data/profile";
import { socials } from "@/data/profile";

export function Footer() {
  const { dict } = useI18n();
  const year = new Date().getFullYear();

  const socialIcons: Record<string, React.ElementType> = {
    github: Github,
    linkedin: Linkedin,
    x: X,
  };

  const configuredSocials = socials.filter((s) => s.href.length > 0);

  return (
    <footer className="border-t border-white/5 bg-carbon/80 backdrop-blur-sm relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-violet/5 blur-[120px] rounded-full -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 mb-12">
          {/* Logo */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded bg-gradient-to-br from-gold to-violet flex items-center justify-center text-[9px] font-black text-void tracking-tighter">
                AP
              </div>
              <span className="text-xl font-display font-bold tracking-tight text-pearl">
                {profile.name}
              </span>
            </div>
            <p className="mt-4 text-sm text-dim leading-relaxed max-w-xs">
              {dict.about.subtitle || "Construire aujourd'hui les solutions de demain."}
            </p>
            {/* WhatsApp dans le footer */}
            <a
              href={profile.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-lg border border-gold/50 bg-gold/10 text-gold px-4 py-2 text-sm font-medium hover:bg-gold/20 transition-all"
            >
              <MessageSquare size={16} strokeWidth={2} />
              WhatsApp
            </a>
          </div>

          {/* Navigation rapide */}
          <div className="lg:col-span-2 col-span-2 grid grid-cols-2 gap-6">
            <div>
              <h4 className="text-xs font-display font-semibold uppercase tracking-wider text-dim mb-6">
                Navigation
              </h4>
              <ul className="space-y-3">
                {(["home", "about", "skills", "projects", "experience", "lab", "contact"] as const).map(
                  (id) => (
                    <li key={id}>
                      <Link
                        href={`#${id}`}
                        className="text-sm text-mist hover:text-pearl transition-colors"
                      >
                        {dict.nav[id]}
                      </Link>
                    </li>
                  )
                )}
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-display font-semibold uppercase tracking-wider text-dim mb-6">
                Services
              </h4>
              <ul className="space-y-3">
                <li>
                  <a href="#contact" className="text-sm text-mist hover:text-pearl transition-colors">
                    {dict.skills.categories.frontend}
                  </a>
                </li>
                <li>
                  <a href="#contact" className="text-sm text-mist hover:text-pearl transition-colors">
                    {dict.skills.categories.backend}
                  </a>
                </li>
                <li>
                  <a href="#contact" className="text-sm text-mist hover:text-pearl transition-colors">
                    {dict.skills.categories.saas}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact */}
          <div className="lg:col-span-1">
            <h4 className="text-xs font-display font-semibold uppercase tracking-wider text-dim mb-6">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <Mail size={16} strokeWidth={1.5} className="text-violet-soft" />
                <a href="mailto:alagboprosper11@gmail.com" className="text-sm text-mist hover:text-pearl transition-colors break-words">
                  alagboprosper11@gmail.com
                </a>
              </li>
            </ul>
            <div className="mt-6 flex gap-3">
              {socials.map((s) => {
                const Icon = socialIcons[s.id];
                if (!Icon || !s.href) return null;
                return (
                  <a
                    key={s.id}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-lg border border-white/10 bg-carbon/80 flex items-center justify-center text-mist hover:text-violet-soft hover:border-violet-soft/60 transition-all glass"
                    aria-label={s.label}
                  >
                    <Icon size={18} strokeWidth={1.6} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-dim">
            © {year} {dict.footer.rights}
          </p>
          <p className="text-xs text-dim flex items-center gap-1">
            {dict.footer.signature || "Built with curiosity, creativity & technology."}
          </p>
          <a
            href="#home"
            className="w-8 h-8 rounded-lg border border-white/10 bg-carbon/80 flex items-center justify-center text-mist hover:text-violet-soft hover:border-violet-soft/60 transition-all glass"
            aria-label="Retour en haut"
          >
            <ArrowUp size={16} strokeWidth={1.6} />
          </a>
        </div>
      </div>
    </footer>
  );
}

// Import MessageSquare for the footer
import { MessageSquare } from "lucide-react";
