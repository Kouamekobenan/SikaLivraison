import type { NextConfig } from "next";

const backendInternalUrl =
  process.env.BACKEND_INTERNAL_URL || "http://127.0.0.1:3001";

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
  async rewrites() {
    return [
      {
        source: "/api/v1/:path*",
        destination: `${backendInternalUrl}/api/v1/:path*`,
      },
      {
        source: "/socket.io/:path*",
        destination: `${backendInternalUrl}/socket.io/:path*`,
      },
    ];
  },
};

export default nextConfig;
