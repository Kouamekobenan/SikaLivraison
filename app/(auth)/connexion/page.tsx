"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { ArrowLeft, Phone, ShieldCheck } from "lucide-react";

export default function ConnexionPage() {
  const router = useRouter();
  const [phone, setPhone] = React.useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.trim()) {
      router.push(`/verification?phone=${encodeURIComponent(phone.trim())}`);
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
            <h1 className="text-xl font-black text-[#1C1814]">Connexion</h1>
            <p className="text-xs text-[#5C5343]">FindLiv Abidjan</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5 text-left">
            <label className="text-xs font-bold text-[#1C1814]">
              Numéro de téléphone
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
            <span className="text-[11px] text-[#7D725E]">
              Un code SMS de vérification à 4 chiffres vous sera envoyé.
            </span>
          </div>

          <Button type="submit" size="lg" fullWidth className="mt-4">
            Recevoir le code de connexion
          </Button>
        </form>

        <div className="mt-6 pt-6 border-t border-[#E8DEC9] text-center text-xs text-[#5C5343]">
          Nouveau sur FindLiv ?{" "}
          <Link href="/inscription" className="font-bold text-[#DE5E06] hover:underline">
            Créer un compte
          </Link>
        </div>
      </div>
    </div>
  );
}

