"use client";

import * as React from "react";
import { formatXOF } from "../../../lib/utils/format-xof";
import { TrendingUp, BarChart3, Users, Package } from "lucide-react";

export default function AdminStatistiquesPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h1 className="text-2xl font-black text-[#1C1814]">
        Statistiques & Performances
      </h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-[#E8DEC9]">
          <span className="text-xs font-bold text-[#7D725E] block">Livraisons réussies</span>
          <span className="text-2xl font-black text-[#1C1814] mt-1 block">99.4 %</span>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-[#E8DEC9]">
          <span className="text-xs font-bold text-[#7D725E] block">Temps moyen</span>
          <span className="text-2xl font-black text-[#1C1814] mt-1 block">24 min</span>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-[#E8DEC9]">
          <span className="text-xs font-bold text-[#7D725E] block">Satisfaction client</span>
          <span className="text-2xl font-black text-[#2E8B57] mt-1 block">4.9 / 5</span>
        </div>
      </div>
    </div>
  );
}

