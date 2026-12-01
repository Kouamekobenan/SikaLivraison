"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { authApi } from "../../../lib/api/client";
import { ArrowLeft, Bike } from "lucide-react";

function InscriptionContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialRole = searchParams.get("role") === "RIDER" ? "RIDER" : "CLIENT";

  const [name, setName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [role, setRole] = React.useState<"CLIENT" | "RIDER">(initialRole);
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    if (searchParams.get("role") === "RIDER") {
      setRole("RIDER");
    }
  }, [searchParams]);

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
    <div className="min-h-screen flex flex-col justify-center items-center bg-[#FAF7F2] px-4 py-10">
      <div className="w-full max-w-md bg-white rounded-2xl p-6 sm:p-8 border border-[#E8DEC9]">
        <Link
          href={role === "RIDER" ? "/livreur" : "/"}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#4A463D] hover:text-[#121115] mb-5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Retour</span>
        </Link>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-11 h-11 rounded-xl bg-[#E52E2D] text-white flex items-center justify-center shrink-0">
            <Bike className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-black text-[#121115]">Créer un compte</h1>
            <p className="text-xs text-[#7A7468]">Sika Livraison — Daloa</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Nom et Prénom *"
            placeholder="Ex : Kouassi Ange"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <div className="space-y-1.5 text-left">
            <label className="text-xs font-bold text-[#121115] block">
              Numéro de téléphone *
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-3.5 text-sm font-bold text-[#7A7468]">
                +225
              </span>
              <input
                type="tel"
                inputMode="tel"
                placeholder="07 00 00 00 00"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                className="w-full h-12 pl-16 pr-4 rounded-xl bg-[#FAF7F2] border border-[#E8DEC9] text-sm font-semibold text-[#121115] focus:bg-white focus:outline-none focus:border-[#E52E2D]"
              />
            </div>
          </div>

          <div className="space-y-1.5 text-left pt-1">
            <label className="text-xs font-bold text-[#121115] block">
              Type de compte :
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setRole("CLIENT")}
                className={`h-11 px-3 rounded-xl border text-xs font-bold cursor-pointer transition-colors ${
                  role === "CLIENT"
                    ? "bg-[#E52E2D] border-[#E52E2D] text-white"
                    : "border-[#E8DEC9] bg-[#FAF7F2] text-[#4A463D]"
                }`}
              >
                Client
              </button>
              <button
                type="button"
                onClick={() => setRole("RIDER")}
                className={`h-11 px-3 rounded-xl border text-xs font-bold cursor-pointer transition-colors ${
                  role === "RIDER"
                    ? "bg-[#E52E2D] border-[#E52E2D] text-white"
                    : "border-[#E8DEC9] bg-[#FAF7F2] text-[#4A463D]"
                }`}
              >
                Livreur
              </button>
            </div>
          </div>

          <Button type="submit" size="md" fullWidth disabled={loading}>
            {loading ? "Envoi du code..." : "Recevoir le code SMS"}
          </Button>
        </form>

        <div className="mt-5 pt-5 border-t border-[#E8DEC9] text-center text-xs text-[#4A463D]">
          Déjà inscrit ?{" "}
          <Link href="/connexion" className="font-bold text-[#E52E2D] hover:underline">
            Se connecter
          </Link>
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
