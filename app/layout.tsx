import type { Metadata, Viewport } from "next";
import { fontSans } from "../styles/fonts";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "FindLiv — Livraison multiservices à Abidjan",
  description:
    "Colis, repas, courses, pharmacie : un trajet, un livreur, un suivi. Pensé pour Abidjan.",
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#FA7410",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${fontSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
