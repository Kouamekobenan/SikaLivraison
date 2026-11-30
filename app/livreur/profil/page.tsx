"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "../../../components/ui/button";
import { useAuth } from "../../../context/auth-context";
import { Shield, FileText, LogOut, DollarSign } from "lucide-react";

export default function RiderProfilPage() {
  const router = useRouter();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    toast.success("Déconnexion réussie.");
    router.push("/connexion");
  };

  const initials = (user?.name || "LP")
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="container max-w-2xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-black text-[#1C1814] mb-2">
        Profil Livreur Pro
      </h1>
      <p className="text-xs text-[#5C5343] mb-6">
        Informations du compte et statut coursier professionnel.
      </p>

      <div className="bg-white rounded-3xl p-6 border border-[#E8DEC9] shadow-sm mb-6 flex items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-[#FA7410] text-[#1C1814] flex items-center justify-center font-black text-2xl">
          {initials}
        </div>
        <div>
          <h2 className="text-lg font-black text-[#1C1814]">
            {user?.name || "Coursier FindLiv"}
          </h2>
          <p className="text-xs text-[#5C5343]">{user?.phone}</p>
          <div className="flex items-center gap-2 mt-1">
            <span className="px-2 py-0.5 rounded-full bg-[#E4F4EA] text-[#2E8B57] text-[10px] font-bold">
              {user?.riderProfile?.verificationStatus || "RIDER"}
            </span>
            <span className="text-xs text-[#7D725E]">
              {user?.riderProfile?.vehicleType || "MOTO"}{" "}
              {user?.riderProfile?.plateNumber || ""}
            </span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-4 border border-[#E8DEC9] shadow-sm divide-y divide-[#E8DEC9]/60">
        <Link
          href="/livreur/documents"
          className="flex items-center justify-between p-3 rounded-2xl hover:bg-[#FBF5E8]"
        >
          <div className="flex items-center gap-3">
            <FileText className="w-5 h-5 text-[#DE5E06]" />
            <span className="text-xs font-bold text-[#1C1814]">
              Mes Pièces administratives (KYC)
            </span>
          </div>
          <span className="text-xs text-[#DE5E06] font-bold">Gérer</span>
        </Link>

        <Link
          href="/livreur/gains"
          className="flex items-center justify-between p-3 rounded-2xl hover:bg-[#FBF5E8]"
        >
          <div className="flex items-center gap-3">
            <DollarSign className="w-5 h-5 text-[#2E8B57]" />
            <span className="text-xs font-bold text-[#1C1814]">
              Mon Portefeuille Pro & Versements
            </span>
          </div>
        </Link>

        <Link
          href="/cgu"
          className="flex items-center justify-between p-3 rounded-2xl hover:bg-[#FBF5E8]"
        >
          <div className="flex items-center gap-3">
            <Shield className="w-5 h-5 text-[#5C5343]" />
            <span className="text-xs font-bold text-[#1C1814]">
              Charte & Règles de livraison
            </span>
          </div>
        </Link>
      </div>

      <div className="text-center pt-6">
        <Button
          variant="ghost"
          size="sm"
          onClick={handleLogout}
          className="text-[#D64545] hover:text-[#D64545] gap-2"
        >
          <LogOut className="w-4 h-4" />
          <span>Déconnexion</span>
        </Button>
      </div>
    </div>
  );
}
