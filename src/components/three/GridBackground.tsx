"use client";

/**
 * Grille futuriste en perspective (CSS) — rendue via .bg-grid et un dégradé
 * vertical pour donner une illusion de profondeur. Plus légère que WebGL.
 */
export function GridBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none mask-fade-edges bg-grid"
      style={{
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px),
          linear-gradient(to top, rgba(5,5,8,1) 0%, rgba(5,5,8,0) 60%)
        `,
        backgroundSize: "72px 72px, 72px 72px, 100% 100%",
      }}
    />
  );
}
