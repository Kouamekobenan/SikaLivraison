import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "FindLiv — Livraison Abidjan",
    short_name: "FindLiv",
    description: "Colis, repas, courses, pharmacie : un trajet, un livreur, un suivi.",
    start_url: "/",
    display: "standalone",
    background_color: "#FBF5E8",
    theme_color: "#FA7410",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}

