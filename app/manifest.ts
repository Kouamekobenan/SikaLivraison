import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Sika Livraison — Daloa",
    short_name: "Sika Livraison",
    description:
      "Service de livraison express à moto à Daloa et environs : colis, repas, pharmacie, courses et retraits en gare.",
    start_url: "/",
    display: "standalone",
    background_color: "#FAF7F2",
    theme_color: "#E52E2D",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      {
        src: "/img/logo.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
