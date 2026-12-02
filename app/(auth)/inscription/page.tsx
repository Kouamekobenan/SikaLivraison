"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { Button } from "../../../components/ui/button";
import { authApi } from "../../../lib/api/client";
import { ArrowLeft, Bike, User } from "lucide-react";

function InscriptionContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const roleParam = searchParams.get("role");

  const [name, setName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [role, setRole] = React.useState<"CLIENT" | "RIDER">(
    roleParam === "RIDER" ? "RIDER" : "CLIENT"
  );
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    if (roleParam === "RIDER") {
      setRole("RIDER");
    }
  }, [roleParam]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim()) return;
    setLoading(true);
    try {
      const res = await authApi.requestOtp({
        phone: phone.trim(),
        name: name.trim(),
        role,
      });
      if (res.devOtpCode && typeof window !== "undefined") {
        sessionStorage.setItem("findliv_dev_otp", res.devOtpCode);
        toast.success(`Votre code de connexion : ${res.devOtpCode}`);
      } else {
        toast.success("Code SMS envoyé !");
      }
      const query = new URLSearchParams({
        phone: res.phone,
        role,
        name: name.trim(),
      });
      router.push(`/verification?${query.toString()}`);
    } catch (err: any) {
      toast.error(err?.message || "Impossible d’initier l’inscription.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-[#FAF7F2] px-4 py-8 sm:py-12">
      <div className="w-full max-w-md space-y-4">
        <div className="flex items-center justify-between px-1">
          <Link
            href={role === "RIDER" ? "/livreur" : "/"}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#4A463D] hover:text-[#121115] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Retour</span>
          </Link>
          <span className="text-[11px] font-bold text-[#7A7468]">
            Sika Livraison • Daloa
          </span>
        </div>

        <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-[#E8DEC9] shadow-sm space-y-6">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-[#E52E2D] text-white flex items-center justify-center shrink-0">
              <Bike className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-black text-[#121115] tracking-tight">
                Créer un compte
              </h1>
              <p className="text-xs text-[#7A7468] mt-0.5">
                Inscription simple par numéro de téléphone.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5 text-left">
              <label className="text-xs font-bold text-[#121115] block">
                Nom et Prénom *
              </label>
              <div className="relative flex items-center">
                <User className="w-4 h-4 text-[#7A7468] absolute left-3.5 pointer-events-none" />
                <input
                  type="text"
                  autoComplete="name"
                  placeholder="Ex : Kouassi Ange"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full h-11 pl-10 pr-4 rounded-xl bg-[#FAF7F2] border border-[#E8DEC9] text-sm font-medium text-[#121115] placeholder:text-[#7A7468] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E52E2D]/15 focus:border-[#E52E2D] transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1.5 text-left">
              <label className="text-xs font-bold text-[#121115] block">
                Numéro de téléphone *
              </label>
              <div className="relative flex items-center">
                <span className="absolute left-3.5 text-xs font-extrabold text-[#4A463D] pr-2.5 border-r border-[#E8DEC9]">
                  +225
                </span>
                <input
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="07 00 00 00 00"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  className="w-full h-11 pl-16 pr-4 rounded-xl bg-[#FAF7F2] border border-[#E8DEC9] text-sm font-bold text-[#121115] placeholder:text-[#7A7468] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E52E2D]/15 focus:border-[#E52E2D] transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1.5 text-left">
              <label className="text-xs font-bold text-[#121115] block">
                Vous êtes :
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setRole("CLIENT")}
                  className={`h-11 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors ${
                    role === "CLIENT"
                      ? "bg-[#E52E2D] border-[#E52E2D] text-white"
                      : "border-[#E8DEC9] bg-[#FAF7F2] text-[#4A463D]"
                  }`}
                >
                  <User className="w-3.5 h-3.5" />
                  <span>Client</span>
                </button>
                <button
                  type="button"
                  onClick={() => setRole("RIDER")}
                  className={`h-11 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors ${
                    role === "RIDER"
                      ? "bg-[#E52E2D] border-[#E52E2D] text-white"
                      : "border-[#E8DEC9] bg-[#FAF7F2] text-[#4A463D]"
                  }`}
                >
                  <Bike className="w-3.5 h-3.5" />
                  <span>Livreur</span>
                </button>
              </div>
            </div>

            <Button type="submit" size="md" fullWidth disabled={loading}>
              {loading ? "Envoi du code..." : "Recevoir le code SMS"}
            </Button>
          </form>

          <div className="pt-4 border-t border-[#E8DEC9] text-center text-xs text-[#4A463D]">
            Déjà inscrit ?{" "}
            <Link
              href="/connexion"
              className="font-bold text-[#E52E2D] hover:underline"
            >
              Se connecter
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function InscriptionPage() {
  return (
    <React.Suspense fallback={<div className="min-h-screen bg-[#FAF7F2]" />}>
      <InscriptionContent />
    </React.Suspense>
  );
}
