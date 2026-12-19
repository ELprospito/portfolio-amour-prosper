"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, MessageCircle, X } from "lucide-react";
import { useI18n } from "@/i18n/I18nContext";
import { profile } from "@/data/profile";

const sections = [
  "home",
  "about",
  "skills",
  "projects",
  "experience",
  "lab",
  "contact",
] as const;

type SectionId = (typeof sections)[number];

const links = sections.filter((id) => id !== "contact");

/** Section visible à l'écran (suivi par IntersectionObserver). */
function useActiveSection(): SectionId {
  const pathname = usePathname();
  const [active, setActive] = useState<SectionId>("home");

  useEffect(() => {
    if (pathname !== "/") return;
    const elements = sections
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id as SectionId);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return pathname === "/" ? active : "projects";
}

function LocaleToggle() {
  const { locale, setLocale, dict } = useI18n();
  return (
    <div
      role="group"
      aria-label={dict.a11y.language}
      className="flex items-center rounded-md border border-white/10 p-0.5 text-[11px] font-semibold tracking-wider"
    >
      {(["fr", "en"] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLocale(l)}
          aria-pressed={locale === l}
          className={`rounded px-2 py-1 uppercase transition-colors ${
            locale === l ? "bg-gold text-void" : "text-mist hover:text-pearl"
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

export function Navbar() {
  const { dict } = useI18n();
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Menu mobile : bloque le scroll, fermeture avec Échap
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
          scrolled || open
            ? "border-white/[0.07] bg-void/80 backdrop-blur-md"
            : "border-transparent"
        }`}
      >
        <nav
          aria-label={dict.a11y.mainNav}
          className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6 md:px-10"
        >
          <Link
            href="/#home"
            aria-label={dict.a11y.home}
            className="flex shrink-0 items-center gap-3"
            onClick={() => setOpen(false)}
          >
            <span className="grid h-9 w-9 place-items-center rounded-md border border-gold/60 font-display text-sm font-bold text-gold">
              AP
            </span>
            <span className="hidden whitespace-nowrap font-display text-[15px] font-semibold tracking-tight text-pearl xl:block">
              {profile.name}
            </span>
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {links.map((id) => (
              <li key={id}>
                <Link
                  href={`/#${id}`}
                  aria-current={active === id ? "true" : undefined}
                  className={`relative whitespace-nowrap px-3 py-2 text-sm transition-colors ${
                    active === id ? "text-pearl" : "text-mist hover:text-pearl"
                  }`}
                >
                  {dict.nav[id]}
                  {active === id && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-3 -bottom-0.5 h-px bg-gold"
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-3 lg:flex">
            <LocaleToggle />
            <a
              href={profile.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="grid h-9 w-9 place-items-center rounded-md border border-white/10 text-mist transition-colors hover:border-gold/60 hover:text-gold"
            >
              <MessageCircle size={16} />
            </a>
            <Link
              href="/#contact"
              className="whitespace-nowrap rounded-md border border-gold/60 px-4 py-2 text-sm font-medium text-gold transition-colors hover:bg-gold hover:text-void"
            >
              {dict.nav.contact}
            </Link>
          </div>

          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-md text-pearl lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? dict.a11y.closeMenu : dict.a11y.openMenu}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={dict.a11y.mainNav}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 flex flex-col bg-void/95 px-6 pb-10 pt-24 backdrop-blur-xl lg:hidden"
          >
            <ul>
              {sections.map((id, i) => (
                <motion.li
                  key={id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * i }}
                >
                  <Link
                    href={`/#${id}`}
                    onClick={() => setOpen(false)}
                    className={`block border-b border-white/[0.07] py-4 font-display text-2xl ${
                      active === id ? "text-gold" : "text-pearl"
                    }`}
                  >
                    {dict.nav[id]}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="mt-auto flex items-center justify-between gap-4 pt-8">
              <LocaleToggle />
              <a
                href={profile.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-gold/60 px-4 py-2 text-sm font-medium text-gold"
              >
                <MessageCircle size={16} />
                WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}