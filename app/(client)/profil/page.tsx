"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "../../../components/ui/button";
import { useAuth } from "../../../context/auth-context";
import { siteConfig } from "../../../config/site";
import {
  Phone,
  Bike,
  Shield,
  Headphones,
  LogOut,
  ChevronRight,
  BadgeCheck,
  History,
  LayoutDashboard,
} from "lucide-react";

export default function ProfilPage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    toast.success("Vous êtes déconnecté.");
    router.push("/connexion");
  };

  if (!isLoading && !isAuthenticated) {
    return (
      <div className="container max-w-md mx-auto px-4 py-14 text-center space-y-4">
        <div className="bg-white rounded-3xl p-8 border border-[#E8DEC9] shadow-sm space-y-4">
          <h1 className="text-2xl font-black text-[#1C1814]">Mon Compte</h1>
          <p className="text-xs text-[#5C5343]">
            Connectez-vous avec votre numéro de téléphone pour accéder à votre profil, vos adresses et l&apos;historique de vos livraisons.
          </p>
          <div className="space-y-2 pt-2">
            <Link href="/connexion" className="block">
              <Button fullWidth size="lg">
                Se connecter par SMS
              </Button>
            </Link>
            <Link href="/inscription" className="block">
              <Button fullWidth variant="ghost">
                Créer un compte Client ou Livreur Pro
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const initials = (user?.name || "FL")
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="container max-w-2xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1C1814] tracking-tight">
          Mon Profil
        </h1>
        <p className="text-sm text-[#5C5343] mt-0.5">
          Gérez vos coordonnées et vos préférences de livraison.
        </p>
      </div>

      <div className="space-y-6">
        <div className="bg-white rounded-3xl p-6 border border-[#E8DEC9] shadow-sm flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-[#FA7410] text-[#1C1814] flex items-center justify-center font-black text-2xl ring-4 ring-[#FFF4EA] shrink-0">
            {initials}
          </div>

          <div className="min-w-0">
            <h2 className="text-lg font-black text-[#1C1814] truncate">
              {user?.name || "Chargement..."}
            </h2>
            <p className="text-xs text-[#5C5343] flex items-center gap-1 mt-0.5">
              <Phone className="w-3.5 h-3.5 text-[#DE5E06]" />
              {user?.phone}
            </p>
            <span className="inline-flex items-center gap-1 mt-2 px-2 py-0.5 rounded-full bg-[#E4F4EA] text-[#2E8B57] text-[10px] font-bold">
              <BadgeCheck className="w-3 h-3" />
              Rôle : {user?.role}
            </span>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-4 border border-[#E8DEC9] shadow-sm divide-y divide-[#E8DEC9]/60">
          <Link
            href="/historique"
            className="group flex items-center justify-between p-3 rounded-2xl hover:bg-[#FBF5E8] transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#FFF4EA] text-[#DE5E06] flex items-center justify-center">
                <History className="w-5 h-5" />
              </div>
              <div>
                <span className="text-sm font-bold text-[#1C1814] block">
                  Historique de mes commandes
                </span>
                <span className="text-xs text-[#7D725E]">
                  Suivre mes livraisons actives et passées
                </span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#7D725E]" />
          </Link>

          {user?.role === "RIDER" ? (
            <Link
              href="/livreur"
              className="group flex items-center justify-between p-3 rounded-2xl hover:bg-[#FBF5E8] transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#E4F4EA] text-[#2E8B57] flex items-center justify-center">
                  <Bike className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-sm font-bold text-[#1C1814] block">
                    Accéder à mon Espace Livreur Pro
                  </span>
                  <span className="text-xs text-[#7D725E]">
                    Missions, GPS, gains et portefeuille
                  </span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#2E8B57]" />
            </Link>
          ) : (
            <Link
              href="/livreur/onboarding"
              className="group flex items-center justify-between p-3 rounded-2xl hover:bg-[#FBF5E8] transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#FFF4EA] text-[#DE5E06] flex items-center justify-center">
                  <Bike className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-sm font-bold text-[#1C1814] block">
                    Devenir Livreur Pro FindLiv
                  </span>
                  <span className="text-xs text-[#7D725E]">
                    Rejoignez la flotte et générez des revenus
                  </span>
                </div>
              </div>
              <span className="flex items-center gap-0.5 text-xs font-bold text-[#DE5E06]">
                Postuler
                <ChevronRight className="w-4 h-4" />
              </span>
            </Link>
          )}

          {user?.role === "ADMIN" && (
            <Link
              href="/admin"
              className="group flex items-center justify-between p-3 rounded-2xl hover:bg-[#FBF5E8] transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#E3EEF9] text-[#2F6FB3] flex items-center justify-center">
                  <LayoutDashboard className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-sm font-bold text-[#1C1814] block">
                    Backoffice Supervision Admin
                  </span>
                  <span className="text-xs text-[#7D725E]">
                    KPIs, livreurs, tarifs et litiges
                  </span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#2F6FB3]" />
            </Link>
          )}

          <Link
            href="/cgu"
            className="group flex items-center justify-between p-3 rounded-2xl hover:bg-[#FBF5E8] transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#F4ECDB] text-[#5C5343] flex items-center justify-center">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <span className="text-sm font-bold text-[#1C1814] block">
                  Conditions générales & Sécurité
                </span>
                <span className="text-xs text-[#7D725E]">
                  Protection des biens et des données
                </span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#7D725E]" />
          </Link>

          <a
            href={`tel:${siteConfig.phone}`}
            className="group flex items-center justify-between p-3 rounded-2xl hover:bg-[#FBF5E8] transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#E3EEF9] text-[#2F6FB3] flex items-center justify-center">
                <Headphones className="w-5 h-5" />
              </div>
              <div>
                <span className="text-sm font-bold text-[#1C1814] block">
                  Service Client
                </span>
                <span className="text-xs text-[#7D725E]">
                  Assistance téléphonique 7j/7 ({siteConfig.displayPhone})
                </span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#2F6FB3]" />
          </a>
        </div>

        <div className="text-center pt-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleLogout}
            className="text-[#D64545] hover:text-[#D64545] hover:bg-[#D64545]/10 gap-2"
          >
            <LogOut className="w-4 h-4" />
            <span>Se déconnecter</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
