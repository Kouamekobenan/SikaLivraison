"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "../../../components/ui/button";
import { Phone, Bike, Shield, FileText, LogOut } from "lucide-react";

export default function RiderProfilPage() {
  return (
    <div className="container max-w-2xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-black text-[#1C1814] mb-2">
        Profil Livreur
      </h1>
      <p className="text-xs text-[#5C5343] mb-6">
        Informations du compte et statut coursier.
      </p>

      <div className="bg-white rounded-3xl p-6 border border-[#E8DEC9] shadow-sm mb-6 flex items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-[#FA7410] text-[#1C1814] flex items-center justify-center font-black text-2xl">
          IK
        </div>
        <div>
          <h2 className="text-lg font-black text-[#1C1814]">Ibrahim Koné</h2>
          <p className="text-xs text-[#5C5343]">+225 07 01 02 03 04</p>
          <div className="flex items-center gap-2 mt-1">
            <span className="px-2 py-0.5 rounded-full bg-[#E4F4EA] text-[#2E8B57] text-[10px] font-bold">
              Coursier Actif
            </span>
            <span className="text-xs text-[#7D725E]">Moto 8472 HF 01</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-4 border border-[#E8DEC9] shadow-sm divide-y divide-[#E8DEC9]/60">
        <Link href="/livreur/documents" className="flex items-center justify-between p-3 rounded-2xl hover:bg-[#FBF5E8]">
          <div className="flex items-center gap-3">
            <FileText className="w-5 h-5 text-[#DE5E06]" />
            <span className="text-xs font-bold text-[#1C1814]">Mes Pièces administratives</span>
          </div>
          <span className="text-xs text-[#2E8B57] font-bold">À jour</span>
        </Link>

        <Link href="/cgu" className="flex items-center justify-between p-3 rounded-2xl hover:bg-[#FBF5E8]">
          <div className="flex items-center gap-3">
            <Shield className="w-5 h-5 text-[#5C5343]" />
            <span className="text-xs font-bold text-[#1C1814]">Charte & Règles de livraison</span>
          </div>
        </Link>
      </div>

      <div className="text-center pt-6">
        <Link href="/connexion">
          <Button variant="ghost" size="sm" className="text-[#D64545] hover:text-[#D64545] gap-2">
            <LogOut className="w-4 h-4" />
            <span>Déconnexion</span>
          </Button>
        </Link>
      </div>
    </div>
  );
}

