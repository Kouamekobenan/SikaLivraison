"use client";

import Link from "next/link";
import { PageShell } from "../../../components/layout/page-shell";

export default function ConfidentialitePage() {
  return (
    <PageShell>
      <div className="container max-w-3xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-black mb-4">Politique de Confidentialité</h1>
        <div className="bg-white p-6 rounded-3xl border border-[#E8DEC9] space-y-4 text-xs leading-relaxed text-[#5C5343]">
          <p>
            FindLiv s&apos;engage à protéger les données personnelles de ses utilisateurs et coursiers à Abidjan.
          </p>
          <h2 className="font-bold text-[#1C1814] text-sm">Géolocalisation</h2>
          <p>
            Les coordonnées GPS ne sont collectées qu&apos;avec consentement explicite et strictement pendant la durée d&apos;une mission active.
          </p>
        </div>
      </div>
    </PageShell>
  );
}

