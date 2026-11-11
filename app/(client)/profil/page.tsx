"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "../../../components/ui/button";
import { User, Phone, MapPin, Bike, Shield, Headphones, LogOut } from "lucide-react";

export default function ProfilPage() {
  return (
    <div className="container max-w-2xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1C1814]">
          Mon Profil
        </h1>
        <p className="text-sm text-[#5C5343] mt-0.5">
          Gérez vos coordonnées et vos préférences de livraison.
        </p>
      </div>

      <div className="space-y-6">
        {/* User Card */}
        <div className="bg-white rounded-3xl p-6 border border-[#E8DEC9] shadow-sm flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-[#FA7410] text-[#1C1814] flex items-center justify-center font-black text-2xl">
            KJ
          </div>
          <div>
            <h2 className="text-lg font-black text-[#1C1814]">Kouamé Jean</h2>
            <p className="text-xs text-[#5C5343] flex items-center gap-1 mt-0.5">
              <Phone className="w-3.5 h-3.5 text-[#DE5E06]" />
              +225 07 48 92 10 11
            </p>
            <span className="inline-block mt-2 px-2 py-0.5 rounded-full bg-[#E4F4EA] text-[#2E8B57] text-[10px] font-bold">
              Compte vérifié
            </span>
          </div>
        </div>

        {/* Quick Links Menu */}
        <div className="bg-white rounded-3xl p-4 border border-[#E8DEC9] shadow-sm divide-y divide-[#E8DEC9]/60">
          <Link
            href="/livreur/onboarding"
            className="flex items-center justify-between p-3 rounded-2xl hover:bg-[#FBF5E8] transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#FFF4EA] text-[#DE5E06] flex items-center justify-center">
                <Bike className="w-5 h-5" />
              </div>
              <div className="text-left">
                <span className="text-sm font-bold text-[#1C1814] block">
                  Devenir Livreur FindLiv
                </span>
                <span className="text-xs text-[#7D725E]">
                  Rejoignez la flotte et générez des revenus
                </span>
              </div>
            </div>
            <span className="text-xs font-bold text-[#DE5E06]">Postuler</span>
          </Link>

          <Link
            href="/cgu"
            className="flex items-center justify-between p-3 rounded-2xl hover:bg-[#FBF5E8] transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#F4ECDB] text-[#5C5343] flex items-center justify-center">
                <Shield className="w-5 h-5" />
              </div>
              <div className="text-left">
                <span className="text-sm font-bold text-[#1C1814] block">
                  Conditions générales & Sécurité
                </span>
                <span className="text-xs text-[#7D725E]">
                  Protection des biens et des données
                </span>
              </div>
            </div>
          </Link>

          <a
            href="tel:+2250700000000"
            className="flex items-center justify-between p-3 rounded-2xl hover:bg-[#FBF5E8] transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#E3EEF9] text-[#2F6FB3] flex items-center justify-center">
                <Headphones className="w-5 h-5" />
              </div>
              <div className="text-left">
                <span className="text-sm font-bold text-[#1C1814] block">
                  Service Client FindLiv
                </span>
                <span className="text-xs text-[#7D725E]">
                  Assistance téléphonique Abidjan 7j/7
                </span>
              </div>
            </div>
            <span className="text-xs font-bold text-[#2F6FB3]">Appeler</span>
          </a>
        </div>

        {/* Logout */}
        <div className="text-center pt-2">
          <Link href="/connexion">
            <Button variant="ghost" size="sm" className="text-[#D64545] hover:text-[#D64545] gap-2">
              <LogOut className="w-4 h-4" />
              <span>Se déconnecter</span>
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

