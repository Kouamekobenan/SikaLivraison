"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { authApi } from "../../../lib/api/client";
import { ArrowLeft } from "lucide-react";

export default function InscriptionPage() {
  const router = useRouter();
  const [name, setName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [role, setRole] = React.useState<"CLIENT" | "RIDER">("CLIENT");
  const [loading, setLoading] = React.useState(false);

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
        toast.info(`Code SMS de test : ${res.devOtpCode}`);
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
    <div className="min-h-screen flex flex-col justify-center items-center bg-[#FBF5E8] px-4 py-12">
      <div className="w-full max-w-md bg-white rounded-3xl p-8 border border-[#E8DEC9] shadow-sm">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5C5343] hover:text-[#1C1814] mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Retour</span>
        </Link>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-[#FA7410] flex items-center justify-center font-black text-2xl text-[#1C1814]">
            FL
          </div>
          <div>
            <h1 className="text-xl font-black text-[#1C1814]">Créer un compte</h1>
            <p className="text-xs text-[#5C5343]">Rejoignez Sika / FindLiv</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Nom et Prénom *"
            placeholder="Ex: Kouassi Ange"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <div className="space-y-1.5 text-left">
            <label className="text-xs font-bold text-[#1C1814]">
              Numéro de téléphone *
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-3.5 text-sm font-bold text-[#7D725E]">
                +225
              </span>
              <input
                type="tel"
                placeholder="07 00 00 00 00"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                className="w-full h-12 pl-16 pr-4 rounded-xl bg-white border border-[#E8DEC9] text-sm font-semibold text-[#1C1814] focus:outline-none focus:ring-2 focus:ring-[#FA7410]"
              />
            </div>
          </div>

          <div className="space-y-1.5 text-left pt-2">
            <label className="text-xs font-bold text-[#1C1814]">
              Vous utilisez FindLiv en tant que :
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setRole("CLIENT")}
                className={`py-3 px-3 rounded-xl border text-xs font-bold cursor-pointer transition-all ${
                  role === "CLIENT"
                    ? "bg-[#FFF4EA] border-[#FA7410] text-[#1C1814] ring-2 ring-[#FA7410]/20"
                    : "border-[#E8DEC9] bg-white text-[#5C5343]"
                }`}
              >
                Client / Particulier
              </button>
              <button
                type="button"
                onClick={() => setRole("RIDER")}
                className={`py-3 px-3 rounded-xl border text-xs font-bold cursor-pointer transition-all ${
                  role === "RIDER"
                    ? "bg-[#FFF4EA] border-[#FA7410] text-[#1C1814] ring-2 ring-[#FA7410]/20"
                    : "border-[#E8DEC9] bg-white text-[#5C5343]"
                }`}
              >
                Livreur Pro
              </button>
            </div>
          </div>

          <Button type="submit" size="lg" fullWidth disabled={loading} className="mt-4">
            {loading ? "Envoi du SMS..." : "S'inscrire par SMS"}
          </Button>
        </form>

        <div className="mt-6 pt-6 border-t border-[#E8DEC9] text-center text-xs text-[#5C5343]">
          Déjà un compte ?{" "}
          <Link href="/connexion" className="font-bold text-[#DE5E06] hover:underline">
            Se connecter
          </Link>
        </div>
      </div>
    </div>
  );
}
