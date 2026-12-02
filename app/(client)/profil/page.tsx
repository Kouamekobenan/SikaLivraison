"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "../../../components/ui/button";
import { useAuth } from "../../../context/auth-context";
import { siteConfig } from "../../../config/site";
import { authApi } from "../../../lib/api/client";
import {
  Phone,
  MessageCircle,
  Bike,
  Shield,
  LogOut,
  ChevronRight,
  Clock,
  LayoutDashboard,
  User,
  Pencil,
  Check,
  X,
  PlusCircle,
  Lock,
} from "lucide-react";

const ROLE_LABELS: Record<string, string> = {
  CLIENT: "Compte Client",
  RIDER: "Compte Livreur",
  ADMIN: "Administrateur",
};

export default function ProfilPage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading, refreshProfile, logout } = useAuth();

  const [editing, setEditing] = React.useState(false);
  const [nameInput, setNameInput] = React.useState("");
  const [saving, setSaving] = React.useState(false);

  React.useEffect(() => {
    if (user?.name) {
      setNameInput(user.name);
    }
  }, [user?.name]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = nameInput.trim();
    if (!trimmed) return;
    setSaving(true);
    try {
      await authApi.updateMe({ name: trimmed });
      await refreshProfile();
      setEditing(false);
      toast.success("Profil mis à jour.");
    } catch (err: any) {
      toast.error(err?.message || "Impossible de mettre à jour le profil.");
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    toast.success("Vous êtes déconnecté.");
    router.push("/connexion");
  };

  if (isLoading) {
    return (
      <div className="container max-w-xl mx-auto px-4 pt-6 pb-28 md:py-10 space-y-5">
        <div className="bg-white rounded-2xl p-6 border border-[#E8DEC9] animate-pulse space-y-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-[#F4EDE2]" />
            <div className="space-y-2 flex-1">
              <div className="h-4 w-32 rounded bg-[#F4EDE2]" />
              <div className="h-3 w-48 rounded bg-[#F4EDE2]" />
            </div>
          </div>
          <div className="h-10 rounded-xl bg-[#F4EDE2]" />
        </div>
      </div>
    );
  }

  // Vue Visiteur (non connecté) : sobre, utile et professionnelle
  if (!isAuthenticated) {
    return (
      <div className="container max-w-xl mx-auto px-4 pt-6 pb-28 md:py-10 space-y-5">
        <div className="bg-white rounded-2xl p-6 sm:p-7 border border-[#E8DEC9] space-y-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-[#E52E2D]/10 text-[#E52E2D] flex items-center justify-center shrink-0">
              <User className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-black text-[#121115] tracking-tight">
                Mon compte
              </h1>
              <p className="text-xs text-[#7A7468]">
                Retrouvez vos courses et suivez vos livraisons à Daloa.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
            <Link href="/connexion" className="block">
              <Button fullWidth size="md">
                Se connecter
              </Button>
            </Link>
            <Link href="/inscription" className="block">
              <Button fullWidth size="md" variant="outline">
                Créer un compte
              </Button>
            </Link>
          </div>
        </div>

        {/* Accès rapides utiles même sans connexion */}
        <div className="space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#7A7468] px-1 block">
            Services & Assistance
          </span>
          <div className="bg-white rounded-2xl border border-[#E8DEC9] divide-y divide-[#E8DEC9]/70 overflow-hidden">
            <Link
              href="/livreur"
              className="flex items-center justify-between p-4 hover:bg-[#FAF7F2] transition-colors"
            >
              <div className="flex items-center gap-3">
                <Bike className="w-4 h-4 text-[#E52E2D]" />
                <div>
                  <span className="text-xs sm:text-sm font-bold text-[#121115] block">
                    Espace Livreur Sika
                  </span>
                  <span className="text-[11px] text-[#7A7468]">
                    Connexion coursier ou inscription à la flotte
                  </span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#7A7468]" />
            </Link>

            <a
              href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
              className="flex items-center justify-between p-4 hover:bg-[#FAF7F2] transition-colors"
            >
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#E52E2D]" />
                <div>
                  <span className="text-xs sm:text-sm font-bold text-[#121115] block">
                    Appeler Sika Livraison
                  </span>
                  <span className="text-[11px] text-[#7A7468]">
                    {siteConfig.displayPhone}
                  </span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#7A7468]" />
            </a>

            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 hover:bg-[#FAF7F2] transition-colors"
            >
              <div className="flex items-center gap-3">
                <MessageCircle className="w-4 h-4 text-emerald-600" />
                <div>
                  <span className="text-xs sm:text-sm font-bold text-[#121115] block">
                    Assistance WhatsApp
                  </span>
                  <span className="text-[11px] text-[#7A7468]">
                    Réponse directe 7j/7
                  </span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#7A7468]" />
            </a>

            <Link
              href="/cgu"
              className="flex items-center justify-between p-4 hover:bg-[#FAF7F2] transition-colors"
            >
              <div className="flex items-center gap-3">
                <Shield className="w-4 h-4 text-[#4A463D]" />
                <span className="text-xs sm:text-sm font-bold text-[#121115]">
                  Conditions générales d&apos;utilisation
                </span>
              </div>
              <ChevronRight className="w-4 h-4 text-[#7A7468]" />
            </Link>
          </div>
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

  return (
    <div className="container max-w-xl mx-auto px-4 pt-6 pb-28 md:py-10 space-y-5">
      <div>
        <h1 className="text-xl sm:text-2xl font-black text-[#121115] tracking-tight">
          Mon compte
        </h1>
        <p className="text-xs text-[#7A7468] mt-0.5">
          Informations personnelles, suivi d&apos;activité et assistance.
        </p>
      </div>

      {/* Carte d'identité utilisateur */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E8DEC9]">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-[#E52E2D] text-white flex items-center justify-center font-black text-lg sm:text-xl shrink-0">
              {initials}
            </div>

            <div className="min-w-0">
              <h2 className="text-base sm:text-lg font-black text-[#121115] truncate">
                {user?.name || "Client Sika"}
              </h2>
              <p className="text-xs font-semibold text-[#4A463D] mt-0.5">
                {user?.phone || user?.email}
              </p>
              <span className="inline-block mt-1.5 px-2 py-0.5 rounded-md bg-[#FAF7F2] border border-[#E8DEC9] text-[10px] font-bold text-[#4A463D]">
                {ROLE_LABELS[user?.role || "CLIENT"] || user?.role}
              </span>
            </div>
          </div>

          {!editing && (
            <button
              type="button"
              onClick={() => setEditing(true)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#FAF7F2] border border-[#E8DEC9] text-xs font-bold text-[#4A463D] hover:text-[#121115] cursor-pointer shrink-0"
            >
              <Pencil className="w-3.5 h-3.5" />
              <span>Modifier</span>
            </button>
          )}
        </div>

        {editing && (
          <form
            onSubmit={handleSaveProfile}
            className="mt-4 pt-4 border-t border-[#E8DEC9] flex items-center gap-2"
          >
            <input
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder="Votre nom complet"
              required
              className="flex-1 h-10 px-3.5 rounded-xl bg-[#FAF7F2] border border-[#E8DEC9] text-xs font-bold text-[#121115] focus:bg-white focus:outline-none focus:border-[#E52E2D]"
            />
            <button
              type="submit"
              disabled={saving}
              className="h-10 px-3.5 rounded-xl bg-[#E52E2D] text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
            >
              <Check className="w-3.5 h-3.5" />
              <span>{saving ? "..." : "OK"}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setNameInput(user?.name || "");
                setEditing(false);
              }}
              className="h-10 w-10 rounded-xl bg-[#FAF7F2] border border-[#E8DEC9] text-[#4A463D] flex items-center justify-center cursor-pointer"
              aria-label="Annuler"
            >
              <X className="w-4 h-4" />
            </button>
          </form>
        )}
      </div>

      {/* Section Activité & Espaces */}
      <div className="space-y-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#7A7468] px-1 block">
          Mes courses & espaces
        </span>
        <div className="bg-white rounded-2xl border border-[#E8DEC9] divide-y divide-[#E8DEC9]/70 overflow-hidden">
          <Link
            href="/commander"
            className="flex items-center justify-between p-4 hover:bg-[#FAF7F2] transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#E52E2D]/10 text-[#E52E2D] flex items-center justify-center shrink-0">
                <PlusCircle className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs sm:text-sm font-bold text-[#121115] block">
                  Commander une course
                </span>
                <span className="text-[11px] text-[#7A7468]">
                  Colis, repas, pharmacie ou retrait en gare
                </span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#7A7468]" />
          </Link>

          <Link
            href="/historique"
            className="flex items-center justify-between p-4 hover:bg-[#FAF7F2] transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#FAF7F2] border border-[#E8DEC9] text-[#121115] flex items-center justify-center shrink-0">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs sm:text-sm font-bold text-[#121115] block">
                  Historique de mes livraisons
                </span>
                <span className="text-[11px] text-[#7A7468]">
                  Courses en cours et livraisons terminées
                </span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#7A7468]" />
          </Link>

          {user?.role === "RIDER" ? (
            <Link
              href="/livreur"
              className="flex items-center justify-between p-4 hover:bg-[#FAF7F2] transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#E52E2D]/10 text-[#E52E2D] flex items-center justify-center shrink-0">
                  <Bike className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs sm:text-sm font-bold text-[#121115] block">
                    Ouvrir mon Espace Livreur
                  </span>
                  <span className="text-[11px] text-[#7A7468]">
                    Missions disponibles, statut en ligne et gains
                  </span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#7A7468]" />
            </Link>
          ) : (
            <Link
              href="/livreur/onboarding"
              className="flex items-center justify-between p-4 hover:bg-[#FAF7F2] transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#FAF7F2] border border-[#E8DEC9] text-[#121115] flex items-center justify-center shrink-0">
                  <Bike className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs sm:text-sm font-bold text-[#121115] block">
                    Devenir livreur à Daloa
                  </span>
                  <span className="text-[11px] text-[#7A7468]">
                    Rejoindre la flotte Sika Livraison
                  </span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#7A7468]" />
            </Link>
          )}

          {user?.role === "ADMIN" && (
            <Link
              href="/admin"
              className="flex items-center justify-between p-4 hover:bg-[#FAF7F2] transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#121115] text-white flex items-center justify-center shrink-0">
                  <LayoutDashboard className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs sm:text-sm font-bold text-[#121115] block">
                    Administration Sika
                  </span>
                  <span className="text-[11px] text-[#7A7468]">
                    Supervision des commandes, tarifs et livreurs
                  </span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#7A7468]" />
            </Link>
          )}
        </div>
      </div>

      {/* Section Assistance & Légal */}
      <div className="space-y-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#7A7468] px-1 block">
          Assistance & informations
        </span>
        <div className="bg-white rounded-2xl border border-[#E8DEC9] divide-y divide-[#E8DEC9]/70 overflow-hidden">
          <a
            href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
            className="flex items-center justify-between p-4 hover:bg-[#FAF7F2] transition-colors"
          >
            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-[#E52E2D]" />
              <div>
                <span className="text-xs sm:text-sm font-bold text-[#121115] block">
                  Service client ({siteConfig.displayPhone})
                </span>
                <span className="text-[11px] text-[#7A7468]">
                  Assistance téléphonique à Daloa
                </span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#7A7468]" />
          </a>

          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-4 hover:bg-[#FAF7F2] transition-colors"
          >
            <div className="flex items-center gap-3">
              <MessageCircle className="w-4 h-4 text-emerald-600" />
              <span className="text-xs sm:text-sm font-bold text-[#121115]">
                Écrire sur WhatsApp
              </span>
            </div>
            <ChevronRight className="w-4 h-4 text-[#7A7468]" />
          </a>

          <Link
            href="/cgu"
            className="flex items-center justify-between p-4 hover:bg-[#FAF7F2] transition-colors"
          >
            <div className="flex items-center gap-3">
              <Shield className="w-4 h-4 text-[#4A463D]" />
              <span className="text-xs sm:text-sm font-bold text-[#121115]">
                Conditions générales (CGU)
              </span>
            </div>
            <ChevronRight className="w-4 h-4 text-[#7A7468]" />
          </Link>

          <Link
            href="/confidentialite"
            className="flex items-center justify-between p-4 hover:bg-[#FAF7F2] transition-colors"
          >
            <div className="flex items-center gap-3">
              <Lock className="w-4 h-4 text-[#4A463D]" />
              <span className="text-xs sm:text-sm font-bold text-[#121115]">
                Politique de confidentialité
              </span>
            </div>
            <ChevronRight className="w-4 h-4 text-[#7A7468]" />
          </Link>
        </div>
      </div>

      {/* Déconnexion */}
      <div className="pt-1">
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
