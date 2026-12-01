"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "../../../components/ui/button";
import { useAuth } from "../../../context/auth-context";
import {
  Shield,
  FileText,
  LogOut,
  Wallet,
  ChevronRight,
  Bike,
} from "lucide-react";

const KYC_LABELS: Record<string, string> = {
  VERIFIED: "Vérifié",
  PENDING: "En vérification",
  SUSPENDED: "Suspendu",
  REJECTED: "Refusé",
};

export default function RiderProfilPage() {
  const router = useRouter();
  const { user, isAuthenticated, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    toast.success("Déconnexion réussie.");
    router.push("/connexion");
  };

  if (!isAuthenticated) {
    return (
      <div className="container max-w-md mx-auto px-4 py-10 text-center">
        <div className="bg-white rounded-2xl p-6 border border-[#E8DEC9] space-y-4">
          <h1 className="text-lg font-black text-[#121115]">Profil Livreur</h1>
          <p className="text-xs text-[#7A7468]">
            Connectez-vous pour accéder aux paramètres de votre compte livreur.
          </p>
          <Link href="/connexion" className="block">
            <Button fullWidth size="md">
              Se connecter
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const initials = (user?.name || "SL")
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const statusKey = user?.riderProfile?.verificationStatus || "PENDING";

  return (
    <div className="container max-w-2xl mx-auto px-4 py-5 sm:py-8 space-y-5">
      <div>
        <h1 className="text-xl sm:text-2xl font-black text-[#121115]">
          Mon profil livreur
        </h1>
        <p className="text-xs text-[#7A7468]">
          Informations de compte, véhicule et pièces justificatives.
        </p>
      </div>

      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E8DEC9] flex items-center gap-3.5">
        <div className="w-14 h-14 rounded-2xl bg-[#E52E2D] text-white flex items-center justify-center font-black text-xl shrink-0">
          {initials}
        </div>
        <div>
          <h2 className="text-base sm:text-lg font-black text-[#121115]">
            {user?.name || "Livreur Sika"}
          </h2>
          <p className="text-xs text-[#4A463D]">{user?.phone}</p>
          <div className="flex flex-wrap items-center gap-2 mt-1">
            <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200">
              {KYC_LABELS[statusKey] || statusKey}
            </span>
            {user?.riderProfile && (
              <span className="text-xs text-[#7A7468]">
                {user.riderProfile.vehicleType}{" "}
                {user.riderProfile.plateNumber
                  ? `• ${user.riderProfile.plateNumber}`
                  : ""}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-[#E8DEC9] divide-y divide-[#E8DEC9]/70 overflow-hidden">
        <Link
          href="/livreur/onboarding"
          className="flex items-center justify-between p-4 hover:bg-[#FAF7F2] transition-colors"
        >
          <div className="flex items-center gap-3">
            <Bike className="w-4 h-4 text-[#E52E2D]" />
            <span className="text-xs sm:text-sm font-bold text-[#121115]">
              Mon véhicule & ma zone à Daloa
            </span>
          </div>
          <ChevronRight className="w-4 h-4 text-[#7A7468]" />
        </Link>

        <Link
          href="/livreur/documents"
          className="flex items-center justify-between p-4 hover:bg-[#FAF7F2] transition-colors"
        >
          <div className="flex items-center gap-3">
            <FileText className="w-4 h-4 text-[#E52E2D]" />
            <span className="text-xs sm:text-sm font-bold text-[#121115]">
              Pièces justificatives (KYC)
            </span>
          </div>
          <ChevronRight className="w-4 h-4 text-[#7A7468]" />
        </Link>

        <Link
          href="/livreur/gains"
          className="flex items-center justify-between p-4 hover:bg-[#FAF7F2] transition-colors"
        >
          <div className="flex items-center gap-3">
            <Wallet className="w-4 h-4 text-emerald-600" />
            <span className="text-xs sm:text-sm font-bold text-[#121115]">
              Portefeuille & retraits Mobile Money
            </span>
          </div>
          <ChevronRight className="w-4 h-4 text-[#7A7468]" />
        </Link>

        <Link
          href="/cgu"
          className="flex items-center justify-between p-4 hover:bg-[#FAF7F2] transition-colors"
        >
          <div className="flex items-center gap-3">
            <Shield className="w-4 h-4 text-[#4A463D]" />
            <span className="text-xs sm:text-sm font-bold text-[#121115]">
              Conditions & charte livreur
            </span>
          </div>
          <ChevronRight className="w-4 h-4 text-[#7A7468]" />
        </Link>
      </div>

      <div className="pt-2">
        <Button
          variant="outline"
          fullWidth
          size="md"
          onClick={handleLogout}
          className="text-[#D64545] border-[#D64545]/30 hover:bg-[#FEECEB] gap-2"
        >
          <LogOut className="w-4 h-4" />
          <span>Se déconnecter</span>
        </Button>
      </div>
    </div>
  );
}
