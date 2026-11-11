"use client";

import * as React from "react";
import Link from "next/link";
import { FileText, CheckCircle2, Clock } from "lucide-react";

export default function RiderDocumentsPage() {
  return (
    <div className="container max-w-2xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-black text-[#1C1814] mb-2">
        Mes Documents
      </h1>
      <p className="text-xs text-[#5C5343] mb-6">
        Vérification administrative pour les coursiers vérifiés FindLiv.
      </p>

      <div className="bg-white rounded-3xl p-6 border border-[#E8DEC9] shadow-sm space-y-4">
        <div className="flex items-center justify-between p-3 rounded-2xl bg-[#FBF5E8]">
          <div className="flex items-center gap-3">
            <FileText className="w-5 h-5 text-[#DE5E06]" />
            <div>
              <span className="text-xs font-bold text-[#1C1814] block">Pièce d&apos;identité (CNI)</span>
              <span className="text-[10px] text-[#7D725E]">Validée le 12/01/2026</span>
            </div>
          </div>
          <CheckCircle2 className="w-5 h-5 text-[#2E8B57]" />
        </div>

        <div className="flex items-center justify-between p-3 rounded-2xl bg-[#FBF5E8]">
          <div className="flex items-center gap-3">
            <FileText className="w-5 h-5 text-[#DE5E06]" />
            <div>
              <span className="text-xs font-bold text-[#1C1814] block">Permis A (Moto)</span>
              <span className="text-[10px] text-[#7D725E]">Validé le 12/01/2026</span>
            </div>
          </div>
          <CheckCircle2 className="w-5 h-5 text-[#2E8B57]" />
        </div>

        <div className="flex items-center justify-between p-3 rounded-2xl bg-[#FBF5E8]">
          <div className="flex items-center gap-3">
            <FileText className="w-5 h-5 text-[#DE5E06]" />
            <div>
              <span className="text-xs font-bold text-[#1C1814] block">Attestation d&apos;assurance</span>
              <span className="text-[10px] text-[#7D725E]">Expire le 31/12/2026</span>
            </div>
          </div>
          <CheckCircle2 className="w-5 h-5 text-[#2E8B57]" />
        </div>
      </div>
    </div>
  );
}

