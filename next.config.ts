import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Dossier personnalisé uniquement en local, jamais sur Vercel
  ...(process.env.VERCEL ? {} : { distDir: ".next_prod" }),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;