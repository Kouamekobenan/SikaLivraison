"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { COMMUNES_ABIDJAN } from "../../../config/communes-abidjan";
import { Bike, ShieldCheck, ArrowLeft, CheckCircle2 } from "lucide-react";

export default function RiderOnboardingPage() {
  const router = useRouter();
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      router.push("/livreur");
    }, 1800);
  };

  return (
    <div className="container max-w-xl mx-auto px-4 py-8">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5C5343] hover:text-[#1C1814] mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Retour</span>
      </Link>

      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8DEC9] shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-[#FFF4EA] text-[#DE5E06] flex items-center justify-center">
            <Bike className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-[#1C1814]">
              Devenir Livreur FindLiv
            </h1>
            <p className="text-xs text-[#5C5343]">
              Rejoignez notre réseau de coursiers à Abidjan
            </p>
          </div>
        </div>

        {submitted ? (
          <div className="p-6 rounded-2xl bg-[#E4F4EA] border border-[#A3D9B5] text-center space-y-2">
            <CheckCircle2 className="w-8 h-8 text-[#2E8B57] mx-auto" />
            <h2 className="text-base font-black text-[#2E8B57]">
              Candidature enregistrée !
            </h2>
            <p className="text-xs text-[#5C5343]">
              Notre équipe à Abidjan vous contactera sous 24h pour la validation de vos pièces. Redirection vers l&apos;espace livreur...
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input label="Nom et Prénoms *" placeholder="Ex: Bakayoko Souleymane" required />
            <Input label="Numéro de téléphone WhatsApp *" placeholder="07 00 00 00 00" required />
            
            <div className="flex flex-col gap-1.5 text-left">
              <label className="text-xs font-bold text-[#1C1814]">
                Votre commune principale d&apos;activité
              </label>
              <select className="w-full h-12 px-3 rounded-xl bg-white border border-[#E8DEC9] text-sm font-medium text-[#1C1814]">
                {COMMUNES_ABIDJAN.map((c) => (
                  <option key={c.id} value={c.name}>{c.name}</option>
                ))}
              </select>
            </div>

            <Input label="Type d'engin *" placeholder="Ex: Moto Yamaha YBR 125" required />
            <Input label="Numéro d'immatriculation (Plaque)" placeholder="Ex: 1234 AB 01" required />

            <div className="p-4 rounded-2xl bg-[#FBF5E8] border border-[#E8DEC9] text-xs text-[#5C5343] space-y-1">
              <span className="font-bold text-[#1C1814] block">Pièces requises après sélection :</span>
              <p>• Pièce d&apos;identité (CNI ou Passeport)</p>
              <p>• Permis de conduire en cours de validité</p>
              <p>• Carte grise et assurance moto</p>
            </div>

            <Button type="submit" size="lg" fullWidth className="mt-4">
              Envoyer ma candidature
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}

