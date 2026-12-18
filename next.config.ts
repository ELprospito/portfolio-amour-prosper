import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: { ignoreDuringBuilds: true },
  // Le site est un portfolio statique ; on garde les images distantes désactivées
  // tant qu'aucun domaine externe n'est configuré.
};

export default nextConfig;
