"use client";

import * as React from "react";
import { formatXOF } from "../../../lib/utils/format-xof";
import { Button } from "../../../components/ui/button";

export default function AdminTarifsPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h1 className="text-2xl font-black text-[#1C1814]">
        Grille Tarifaire (Abidjan)
      </h1>
      <p className="text-xs text-[#5C5343]">
        Tarifs de base et règles kilométriques selon les zones.
      </p>

      <div className="bg-white rounded-3xl p-6 border border-[#E8DEC9] shadow-sm space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-[#E8DEC9]">
          <div>
            <span className="font-bold text-sm block">Course intra-commune (même zone)</span>
            <span className="text-xs text-[#7D725E]">Ex: Cocody ➔ Cocody, Marcory ➔ Marcory</span>
          </div>
          <span className="font-black text-[#DE5E06]">{formatXOF(1200)}</span>
        </div>

        <div className="flex items-center justify-between pb-3 border-b border-[#E8DEC9]">
          <div>
            <span className="font-bold text-sm block">Course inter-communes rapprochées</span>
            <span className="text-xs text-[#7D725E]">Ex: Plateau ➔ Cocody, Treichville ➔ Marcory</span>
          </div>
          <span className="font-black text-[#DE5E06]">{formatXOF(2000)}</span>
        </div>

        <div className="flex items-center justify-between pb-3 border-b border-[#E8DEC9]">
          <div>
            <span className="font-bold text-sm block">Course longue distance (traversée ponts / périphérie)</span>
            <span className="text-xs text-[#7D725E]">Ex: Yopougon ➔ Cocody, Abobo ➔ Port-Bouët</span>
          </div>
          <span className="font-black text-[#DE5E06]">{formatXOF(3500)}</span>
        </div>
      </div>
    </div>
  );
}

