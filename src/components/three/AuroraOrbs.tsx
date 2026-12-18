"use client";

/**
 * Orbes lumineux de fond (CSS) — orbs de dégradés flous doré/violet
 * avec animations de drift (keyframes définies dans globals.css).
 */
export function AuroraOrbs() {
  return (
    <div aria-hidden="true" className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
      <div className="absolute top-10 left-10 w-96 h-96 rounded-full bg-gold/10 blur-[100px] animate-drift" />
      <div className="absolute bottom-20 right-10 w-[500px] h-[500px] rounded-full bg-violet/10 blur-[140px] animate-drift" />
      <div className="absolute top-1/2 left-1/2 w-96 h-96 rounded-full bg-pearl/5 blur-[120px] animate-drift" />
    </div>
  );
}
