"use client";

import * as React from "react";
import Link from "next/link";
import { AlertTriangle, CheckCircle2 } from "lucide-react";

export default function AdminLitigesPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h1 className="text-2xl font-black text-[#1C1814]">
        Gestion des Litiges
      </h1>
      <div className="bg-white rounded-3xl p-8 border border-[#E8DEC9] text-center">
        <CheckCircle2 className="w-10 h-10 text-[#2E8B57] mx-auto mb-2" />
        <h2 className="text-base font-bold text-[#1C1814]">Aucun litige actif</h2>
        <p className="text-xs text-[#5C5343] mt-1">Toutes les réclamations et incidents ont été traités.</p>
      </div>
    </div>
  );
}

