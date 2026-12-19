"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useI18n } from "@/i18n/I18nContext";

declare global {
  interface Window {
    VdkEdgeWebchat?: {
      mount: (config: Record<string, unknown>) => void;
    };
    __prosperAiLoading?: boolean;
  }
}

const BOT_ORIGIN = "https://vdk-viber-runtime-prod.bot.botpress.host";
const BOT_ID = "790c532a-e0df-4d3d-8716-4941886ce3c8";
const GOLD = "#d4af37";
const INK = "#080808";
const OPENED_KEY = "prosper-ai-opened";

/** Trouve le bouton rond du widget (coin bas-droit) sans dépendre de ses classes CSS. */
function findLauncher(): HTMLElement | null {
  const x = document.documentElement.clientWidth - 60;
  const y = document.documentElement.clientHeight - 60;
  let el = document.elementFromPoint(x, y) as HTMLElement | null;
  while (el && el !== document.body && el !== document.documentElement) {
    const rect = el.getBoundingClientRect();
    const raw = getComputedStyle(el).borderTopLeftRadius;
    const radius = raw.endsWith("%")
      ? (parseFloat(raw) / 100) * rect.width
      : parseFloat(raw);
    const round = Math.abs(rect.width - rect.height) < 2 && radius >= rect.width / 2 - 1;
    if (round && rect.width >= 44 && rect.width <= 110) return el;
    el = el.parentElement;
  }
  return null;
}

/** Repeint le bouton du widget aux couleurs du site. */
function brandLauncher(el: HTMLElement) {
  const set = (node: HTMLElement | SVGElement, prop: string, value: string) =>
    node.style.setProperty(prop, value, "important");
  set(el, "background", GOLD);
  set(el, "border", "1px solid #e7c65a");
  set(el, "box-shadow", "0 8px 24px rgba(0,0,0,.5)");
  el.querySelectorAll<SVGElement>("svg, svg *").forEach((n) => {
    set(n, "fill", INK);
    set(n, "color", INK);
  });
}

export function ProsperAI() {
  const { dict } = useI18n();
  const [ready, setReady] = useState(false);
  const [opened, setOpened] = useState(false);

  // Chargement du widget Botpress (fonctionnement inchangé)
  useEffect(() => {
    if (window.__prosperAiLoading) return;
    window.__prosperAiLoading = true;

    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = `${BOT_ORIGIN}/edge/webchat.css`;
    document.head.appendChild(css);

    const script = document.createElement("script");
    script.src = `${BOT_ORIGIN}/edge/webchat.js`;
    script.async = true;

    script.onload = async () => {
      try {
        const response = await fetch(`${BOT_ORIGIN}/edge/bots/${BOT_ID}/config`);
        if (!response.ok) throw new Error("Configuration Webchat indisponible");

        const { webchat } = await response.json();

        window.VdkEdgeWebchat?.mount({
          ...webchat,
          mode: "bubble",
          baseUrl: BOT_ORIGIN,
          botId: BOT_ID,
        });
      } catch (error) {
        console.error("Prosper AI :", error);
        window.__prosperAiLoading = false;
      }
    };

    script.onerror = () => {
      console.error("Impossible de charger Prosper AI.");
      window.__prosperAiLoading = false;
    };

    document.body.appendChild(script);
  }, []);

  // Habillage du bouton aux couleurs du site, une fois le widget monté
  useEffect(() => {
    let tries = 0;
    const id = window.setInterval(() => {
      tries += 1;
      const el = findLauncher();
      if (el) brandLauncher(el);
      if (tries > 40) window.clearInterval(id);
    }, 1500);
    return () => window.clearInterval(id);
  }, []);

  // Étiquette visible tant que le visiteur n'a pas ouvert le chat
  useEffect(() => {
    if (sessionStorage.getItem(OPENED_KEY)) setOpened(true);
    const t = window.setTimeout(() => setReady(true), 1500);
    return () => window.clearTimeout(t);
  }, []);

  const openChat = useCallback(() => {
    findLauncher()?.click();
    sessionStorage.setItem(OPENED_KEY, "1");
    setOpened(true);
  }, []);

  const show = ready && !opened;

  return (
    <AnimatePresence>
      {show && (
        <>
          <span
            aria-hidden="true"
            className="halo pointer-events-none fixed bottom-5 right-5 z-[39] h-20 w-20 rounded-full border border-gold/60"
          />
          <motion.button
            type="button"
            onClick={openChat}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 16 }}
            transition={{ duration: 0.35 }}
            className="fixed bottom-[38px] right-[112px] z-40 hidden items-center gap-3 rounded-full border border-gold/30 bg-carbon/90 py-2 pl-2.5 pr-5 text-left backdrop-blur-md transition-colors hover:border-gold/70 sm:flex"
          >
            <span className="grid h-8 w-8 place-items-center rounded-full bg-gold/15 text-gold">
              <Sparkles size={15} />
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-semibold text-pearl">Prosper AI</span>
              <span className="block text-[11px] text-mist">{dict.assistant.label}</span>
            </span>
          </motion.button>
        </>
      )}
    </AnimatePresence>
  );
}