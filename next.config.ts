import type { NextConfig } from "next";
import os from "node:os";

const backendInternalUrl =
  process.env.BACKEND_INTERNAL_URL || "http://127.0.0.1:3001";

function getLocalLanIps(): string[] {
  const ips: string[] = [];
  const nets = os.networkInterfaces();
  for (const list of Object.values(nets)) {
    for (const net of list || []) {
      if (net.family === "IPv4" && !net.internal) {
        ips.push(net.address);
      }
    }
  }
  return ips;
}

const nextConfig: NextConfig = {
  // Dossier personnalisé uniquement en local, jamais sur Vercel
  ...(process.env.VERCEL ? {} : { distDir: ".next_prod" }),
  allowedDevOrigins: [
    ...getLocalLanIps(),
    "192.168.*.*",
    "10.*.*.*",
    "172.*.*.*",
    "**.local",
    "**.devtunnels.ms",
    "**.ngrok-free.app",
    "**.ngrok.io",
    "**.trycloudflare.com",
    "**.loca.lt",
  ],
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
