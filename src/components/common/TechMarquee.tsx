import { skillGroups } from "@/data/skills";

const names = Array.from(
  new Set(skillGroups.flatMap((g) => g.items.map((i) => i.name)))
);

const edgeMask = "linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)";

/** Bandeau défilant des technologies réellement utilisées (décoratif, masqué aux lecteurs d'écran). */
export function TechMarquee() {
  return (
    <div
      aria-hidden="true"
      className="marquee relative border-y border-white/[0.07] py-4"
      style={{ maskImage: edgeMask, WebkitMaskImage: edgeMask }}
    >
      <div className="marquee-track">
        {[0, 1].map((k) => (
          <ul key={k} className="flex shrink-0 items-center">
            {names.map((n) => (
              <li
                key={n}
                className="flex items-center whitespace-nowrap font-mono text-xs uppercase tracking-[0.22em] text-dim"
              >
                <span className="px-8">{n}</span>
                <span className="text-gold/60">/</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}