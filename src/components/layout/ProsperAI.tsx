"use client";

import { useEffect } from "react";
import { Bot, Sparkles } from "lucide-react";

declare global {
  interface Window {
    VdkEdgeWebchat?: {
      mount: (config: Record<string, unknown>) => void;
    };
    __prosperAiLoading?: boolean;
  }
}

export function ProsperAI() {
  useEffect(() => {
    if (window.__prosperAiLoading) return;
    window.__prosperAiLoading = true;

    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = "https://vdk-viber-runtime-prod.bot.botpress.host/edge/webchat.css";
    document.head.appendChild(css);

    const script = document.createElement("script");
    script.src = "https://vdk-viber-runtime-prod.bot.botpress.host/edge/webchat.js";
    script.async = true;

    script.onload = async () => {
      try {
        const response = await fetch(
          "https://vdk-viber-runtime-prod.bot.botpress.host/edge/bots/790c532a-e0df-4d3d-8716-4941886ce3c8/config"
        );

        if (!response.ok) throw new Error("Configuration Webchat indisponible");

        const { webchat } = await response.json();

        window.VdkEdgeWebchat?.mount({
          ...webchat,
          mode: "bubble",
          baseUrl: "https://vdk-viber-runtime-prod.bot.botpress.host",
          botId: "790c532a-e0df-4d3d-8716-4941886ce3c8",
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

  return (
    <div className="fixed bottom-24 right-3 sm:right-6 z-[9998] pointer-events-none max-w-[calc(100vw-5rem)]">
      <div className="flex items-center gap-1.5 sm:gap-2 rounded-full border border-[#D4AF37]/60 bg-[#111111]/95 px-3 sm:px-4 py-2.5 sm:py-3 shadow-[0_0_25px_rgba(212,175,55,0.18)] backdrop-blur-md">
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D4AF37] opacity-60" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#D4AF37]" />
        </span>
        <Bot className="h-4 w-4 text-[#D4AF37]" />
        <span className="text-[11px] sm:text-xs font-semibold text-white whitespace-nowrap">
          Besoin d'aide ? <span className="text-[#D4AF37]">Prosper AI</span>
        </span>
        <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
      </div>
    </div>
  );
}

