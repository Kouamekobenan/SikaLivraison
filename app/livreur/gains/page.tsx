"use client";

import * as React from "react";
import { formatXOF } from "../../../lib/utils/format-xof";
import { DollarSign, TrendingUp, Calendar, Wallet } from "lucide-react";

export default function RiderGainsPage() {
  return (
    <div className="container max-w-3xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-black text-[#1C1814] mb-2">
        Mes Gains & Versements
      </h1>
      <p className="text-xs text-[#5C5343] mb-6">
        Suivi de votre chiffre d&apos;affaires et des encaissements espèces.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div className="bg-white rounded-3xl p-6 border border-[#E8DEC9] shadow-sm">
          <span className="text-xs font-bold uppercase tracking-wider text-[#7D725E] block">
            Semaine en cours
          </span>
          <span className="text-3xl font-black text-[#1C1814] block mt-1">
            {formatXOF(68500)}
          </span>
          <span className="text-xs text-[#2E8B57] font-semibold mt-1 block">
            28 courses effectuées
          </span>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-[#E8DEC9] shadow-sm">
          <span className="text-xs font-bold uppercase tracking-wider text-[#7D725E] block">
            Espèces à verser
          </span>
          <span className="text-3xl font-black text-[#DE5E06] block mt-1">
            {formatXOF(42000)}
          </span>
          <span className="text-xs text-[#7D725E] mt-1 block">
            Par Wave ou dépôt avant dimanche 20h
          </span>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 border border-[#E8DEC9] shadow-sm">
        <h2 className="text-sm font-extrabold text-[#1C1814] mb-4">
          Derniers versements
        </h2>
        <div className="space-y-3 text-xs">
          <div className="flex items-center justify-between p-3 rounded-xl bg-[#FBF5E8]">
            <div>
              <span className="font-bold text-[#1C1814] block">Versement hebdomadaire S44</span>
              <span className="text-[#7D725E]">03 Nov 2026 • Wave</span>
            </div>
            <span className="font-black text-[#2E8B57]">+{formatXOF(84200)}</span>
          </div>
          <div className="flex items-center justify-between p-3 rounded-xl bg-[#FBF5E8]">
            <div>
              <span className="font-bold text-[#1C1814] block">Versement hebdomadaire S43</span>
              <span className="text-[#7D725E]">27 Oct 2026 • Wave</span>
            </div>
            <span className="font-black text-[#2E8B57]">+{formatXOF(91500)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

