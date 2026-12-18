"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Globe, MessageSquare } from "lucide-react";
import { useI18n } from "@/i18n/I18nContext";
import { profile } from "@/data/profile";

type NavKey = keyof ReturnType<typeof useI18n>["dict"]["nav"];

interface NavItem {
  id: "home" | "about" | "skills" | "projects" | "experience" | "lab" | "contact";
  key: NavKey;
}

const navLinks: NavItem[] = [
  { id: "home", key: "home" },
  { id: "about", key: "about" },
  { id: "skills", key: "skills" },
  { id: "projects", key: "projects" },
  { id: "experience", key: "experience" },
  { id: "lab", key: "lab" },
  { id: "contact", key: "contact" },
];

export function Navbar() {
  const { locale, setLocale, dict } = useI18n();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = React.useState(false);

  const isActive = (id: NavItem["id"]) =>
    id === "home"
      ? pathname === "/" || pathname === ""
      : pathname === `#${id}`;

  const switchLocale = (l: "fr" | "en") => {
    setOpen(false);
    setLocale(l);
    router.push(`/`);
  };

  const t = (key: NavKey) => dict.nav[key] ?? key;

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-void/70 backdrop-blur-md"
        aria-label="Navigation principale"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 group"
            aria-label="Accueil — Amour Prosper"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-gold to-violet flex items-center justify-center shadow-[0_0_15px_rgba(214,179,106,0.4)] group-hover:shadow-[0_0_25px_rgba(214,179,106,0.55)] transition-shadow duration-300">
              <span className="text-[10px] font-display font-black text-void tracking-tighter">AP</span>
            </div>
            <span className="hidden md:block text-xl font-display font-bold tracking-tight text-pearl group-hover:text-gold transition-colors">
              {profile.name}
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.id}
                href={`#${link.id}`}
                className={[
                  "text-sm font-medium transition-colors",
                  isActive(link.id) ? "text-gold" : "text-mist hover:text-pearl",
                ].join(" ")}
                onClick={() => setOpen(false)}
              >
                {t(link.key)}
              </Link>
            ))}

            {/* Bouton WhatsApp au lieu du numéro en clair */}
            <a
              href={profile.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gold/50 bg-gold/10 text-gold text-sm font-medium hover:bg-gold/20 transition-all"
              aria-label="Discuter sur WhatsApp"
            >
              <MessageSquare size={16} strokeWidth={2} />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>

            <button
              onClick={() => switchLocale(locale === "fr" ? "en" : "fr")}
              className="flex items-center gap-2 text-mist hover:text-pearl transition-colors"
              aria-label={`Changer de langue (${locale === "fr" ? "Anglais" : "Français"})`}
            >
              <Globe size={16} strokeWidth={1.5} />
              <span className="text-[10px] uppercase tracking-wider font-semibold">
                {locale === "fr" ? "EN" : "FR"}
              </span>
            </button>

            <a
              href="#contact"
              className="ml-4 rounded-lg border border-white/10 px-4 py-2 text-sm font-medium text-mist hover:border-violet-soft hover:text-violet-soft transition-all glass"
            >
              {t("contact")}
            </a>
          </div>

          <button
            className="md:hidden p-2 text-mist hover:text-pearl transition-colors"
            onClick={() => setOpen((o) => !o)}
            aria-label="Ouvrir le menu"
            aria-expanded={open}
          >
            {open ? <X size={22} strokeWidth={2} /> : <Menu size={22} strokeWidth={2} />}
          </button>
        </div>
      </nav>

      {/* Menu mobile */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed inset-0 z-40 bg-carbon/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8 text-center md:hidden"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl font-display font-bold text-pearl tracking-tighter md:hidden"
            >
              {profile.name}
            </motion.div>
            {navLinks.map((link) => (
              <Link
                key={link.id}
                href={`#${link.id}`}
                className="block py-4 text-xl font-medium text-mist hover:text-pearl transition-colors"
                onClick={() => setOpen(false)}
              >
                {t(link.key)}
              </Link>
            ))}
            <div className="flex items-center gap-3 mt-6 flex-wrap justify-center">
              <a
                href={profile.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gold/50 bg-gold/10 text-gold text-sm font-medium hover:bg-gold/20 transition-all"
              >
                <MessageSquare size={16} strokeWidth={2} />
                WhatsApp
              </a>
              <button
                onClick={() => switchLocale(locale === "fr" ? "en" : "fr")}
                className="text-mist hover:text-pearl"
              >
                {locale === "fr" ? "English" : "Français"}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
