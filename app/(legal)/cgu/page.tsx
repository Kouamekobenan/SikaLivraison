"use client";

import Link from "next/link";
import { PageShell } from "../../../components/layout/page-shell";

export default function CGUPage() {
  return (
    <PageShell>
      <div className="container max-w-3xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-black mb-4">Conditions Générales d&apos;Utilisation</h1>
        <div className="bg-white p-6 rounded-3xl border border-[#E8DEC9] space-y-4 text-xs leading-relaxed text-[#5C5343]">
          <p>
            FindLiv est une plateforme de mise en relation pour la livraison multiservices opérant à Abidjan, Côte d&apos;Ivoire.
          </p>
          <h2 className="font-bold text-[#1C1814] text-sm">1. Modèle à trois positions</h2>
          <p>
            Chaque mission distingue formellement le demandeur du service, le lieu et contact d&apos;enlèvement, ainsi que le destinataire final.
          </p>
          <h2 className="font-bold text-[#1C1814] text-sm">2. Code de sécurité de remise</h2>
          <p>
            La remise du colis par le coursier n&apos;est validée qu&apos;après saisie du code secret à 4 chiffres détenu par le destinataire.
          </p>
        </div>
      </div>
    </PageShell>
  );
}

