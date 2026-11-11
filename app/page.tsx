"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { PageShell } from "../components/layout/page-shell";
import { CATEGORIES } from "../config/categories";
import { Button } from "../components/ui/button";
import {
  Package,
  Utensils,
  ShoppingBag,
  Cross,
  FileText,
  Search,
  MapPin,
  ShieldCheck,
  Zap,
  ArrowRight,
  Bike,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const ICON_MAP: Record<string, React.ElementType> = {
  Package,
  Utensils,
  ShoppingBag,
  Cross,
  FileText,
};

export default function HomePage() {
  const router = useRouter();
  const [trackingInput, setTrackingInput] = React.useState("");

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (trackingInput.trim()) {
      router.push(`/suivi/${encodeURIComponent(trackingInput.trim())}`);
    } else {
      router.push(`/suivi/FLV-8241`);
    }
  };

  return (
    <PageShell>
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-6 pb-14 sm:pt-14 sm:pb-24">
        <div className="container max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Col: Pitch */}
            <div className="lg:col-span-7 flex flex-col items-start gap-6 text-left">
              <div className="liquid-pill inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold text-[#DE5E06]">
                <Zap className="w-3.5 h-3.5 fill-[#FA7410]" />
                <span>La livraison multiservices pensée pour Abidjan</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-[#1C1814] leading-[1.12]">
                Colis, repas, courses, pharmacie.
                <span className="block text-[#DE5E06] mt-1">Un trajet, un livreur, un suivi.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#5C5343] max-w-xl font-medium leading-relaxed">
                Faites enlever un produit à Cocody, Yopougon ou Plateau et livrez-le partout à Abidjan avec un coursier vérifié et code de remise sécurisé.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto pt-2">
                <Link href="/commander" className="w-full sm:w-auto">
                  <button className="liquid-amber-button w-full sm:w-auto h-13 px-7 rounded-2xl text-white font-black text-base flex items-center justify-center gap-2 cursor-pointer">
                    <span>Créer une livraison</span>
                    <ArrowRight className="w-5 h-5 ml-0.5" />
                  </button>
                </Link>
                <Link href="/livreur/onboarding" className="w-full sm:w-auto">
                  <button className="liquid-pill w-full sm:w-auto h-13 px-6 rounded-2xl text-[#1C1814] font-extrabold text-base flex items-center justify-center gap-2 cursor-pointer">
                    <Bike className="w-5 h-5 text-[#DE5E06]" />
                    <span>Devenir Livreur</span>
                  </button>
                </Link>
              </div>

              {/* Reassurance pills */}
              <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-bold text-[#5C5343]">
                <div className="liquid-pill px-3 py-1.5 rounded-xl flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#2E8B57]" />
                  <span>Paiement espèces ou Mobile Money</span>
                </div>
                <div className="liquid-pill px-3 py-1.5 rounded-xl flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#2E8B57]" />
                  <span>Code secret de remise</span>
                </div>
              </div>
            </div>

            {/* Right Col: Quick Tracking & Three-Position Diagram in Liquid Glass Card */}
            <div className="lg:col-span-5">
              <div className="liquid-glass-card rounded-3xl p-6 sm:p-7 flex flex-col gap-5">
                
                {/* Tracking card */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="text-xs font-black uppercase tracking-wider text-[#7D725E]">
                      Suivi de colis express
                    </h2>
                    <span className="text-[10px] font-bold text-[#DE5E06] flex items-center gap-1">
                      <Sparkles className="w-3 h-3" /> En direct
                    </span>
                  </div>

                  <form onSubmit={handleTrackSubmit} className="flex gap-2">
                    <div className="relative flex-1">
                      <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-[#7D725E]" />
                      <input
                        type="text"
                        placeholder="Ex: FLV-8241"
                        value={trackingInput}
                        onChange={(e) => setTrackingInput(e.target.value)}
                        className="w-full h-11 pl-10 pr-3 rounded-2xl bg-white/70 border border-white/90 text-sm text-[#1C1814] font-bold placeholder:text-[#7D725E]/70 focus:outline-none focus:ring-2 focus:ring-[#FA7410] shadow-[inset_0_1px_2px_rgba(0,0,0,0.04)]"
                      />
                    </div>
                    <button
                      type="submit"
                      className="liquid-amber-button h-11 px-5 rounded-2xl text-white font-extrabold text-xs cursor-pointer"
                    >
                      Suivre
                    </button>
                  </form>
                </div>

                <div className="h-px bg-[#E8DEC9]/60" />

                {/* The 3-Position Model Explained */}
                <div className="flex flex-col gap-3">
                  <span className="text-xs font-black uppercase tracking-wider text-[#7D725E]">
                    Le principe FindLiv : 3 positions indépendantes
                  </span>

                  <div className="space-y-2.5 text-xs">
                    <div className="flex items-start gap-3 p-3 rounded-2xl bg-white/60 border border-white/80 shadow-[inset_0_1px_1px_rgba(255,255,255,1)]">
                      <div className="w-7 h-7 rounded-xl bg-[#DE5E06] text-white flex items-center justify-center font-black text-xs shrink-0 shadow-xs">
                        1
                      </div>
                      <div>
                        <strong className="text-[#1C1814] block">Demandeur</strong>
                        <span className="text-[#5C5343]">Le compte qui passe la commande depuis son mobile.</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-3 rounded-2xl bg-[#FFF4EA]/80 border border-[#FFA865]/40 shadow-[inset_0_1px_1px_rgba(255,255,255,1)]">
                      <div className="w-7 h-7 rounded-xl bg-[#FA7410] text-[#1C1814] flex items-center justify-center font-black text-xs shrink-0 shadow-xs">
                        2
                      </div>
                      <div>
                        <strong className="text-[#1C1814] block">Lieu d&apos;enlèvement (Point A)</strong>
                        <span className="text-[#5C5343]">Boutique, vendeur ou maquis où se trouve le colis.</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-3 rounded-2xl bg-[#E4F4EA]/80 border border-[#A3D9B5]/50 shadow-[inset_0_1px_1px_rgba(255,255,255,1)]">
                      <div className="w-7 h-7 rounded-xl bg-[#2E8B57] text-white flex items-center justify-center font-black text-xs shrink-0 shadow-xs">
                        3
                      </div>
                      <div>
                        <strong className="text-[#1C1814] block">Destinataire (Point B)</strong>
                        <span className="text-[#5C5343]">Le lieu final et la personne qui fournit le code de remise.</span>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Category Selection Grid in Liquid Glass */}
      <section className="py-14 relative">
        <div className="container max-w-5xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-2">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-[#DE5E06]">
                Services disponibles
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#1C1814]">
                Que souhaitez-vous faire livrer ?
              </h2>
            </div>
            <Link
              href="/commander"
              className="text-sm font-extrabold text-[#DE5E06] hover:underline inline-flex items-center gap-1"
            >
              Commander maintenant <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CATEGORIES.map((cat) => {
              const Icon = ICON_MAP[cat.icon] || Package;
              return (
                <Link
                  key={cat.id}
                  href={`/commander?category=${cat.slug}`}
                  className="liquid-glass-card group p-5 rounded-3xl flex flex-col justify-between"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-white/90 border border-white flex items-center justify-center text-[#DE5E06] group-hover:bg-[#FA7410] group-hover:text-white shadow-xs transition-all duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    {cat.badge && (
                      <span className="text-[10px] font-black px-2.5 py-1 rounded-full bg-[#FDE8E8] text-[#D64545] border border-[#F8B4B4] shadow-xs">
                        {cat.badge}
                      </span>
                    )}
                  </div>
                  <div>
                    <h3 className="font-black text-lg text-[#1C1814] mb-1">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-[#5C5343] font-medium leading-relaxed">
                      {cat.description}
                    </p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-[#E8DEC9]/50 flex items-center justify-between text-xs">
                    <span className="text-[#7D725E] font-semibold">À partir de</span>
                    <span className="font-black text-[#DE5E06] text-sm">
                      {cat.basePrice} FCFA
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-14 relative">
        <div className="container max-w-5xl mx-auto px-4">
          <div className="text-center max-w-xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-black text-[#1C1814]">
              Simple, rapide, sans ambiguïté
            </h2>
            <p className="text-sm text-[#5C5343] mt-2">
              Chaque étape est horodatée et sécurisée par code de confirmation à Abidjan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="liquid-glass-card p-6 rounded-3xl text-center flex flex-col items-center">
              <div className="w-12 h-12 rounded-2xl bg-[#FFF4EA] text-[#DE5E06] border border-[#FFA865]/40 flex items-center justify-center mb-4 font-black text-xl shadow-xs">
                1
              </div>
              <h3 className="font-black text-base text-[#1C1814] mb-2">
                Renseignez le trajet
              </h3>
              <p className="text-xs text-[#5C5343] leading-relaxed">
                Indiquez contacts et repères visuels pour l&apos;enlèvement et la destination.
              </p>
            </div>

            <div className="liquid-glass-card p-6 rounded-3xl text-center flex flex-col items-center">
              <div className="w-12 h-12 rounded-2xl bg-[#FFF4EA] text-[#DE5E06] border border-[#FFA865]/40 flex items-center justify-center mb-4 font-black text-xl shadow-xs">
                2
              </div>
              <h3 className="font-black text-base text-[#1C1814] mb-2">
                Suivez le livreur
              </h3>
              <p className="text-xs text-[#5C5343] leading-relaxed">
                Consultez sa progression en temps réel et échangez par appel direct.
              </p>
            </div>

            <div className="liquid-glass-card p-6 rounded-3xl text-center flex flex-col items-center">
              <div className="w-12 h-12 rounded-2xl bg-[#FFF4EA] text-[#DE5E06] border border-[#FFA865]/40 flex items-center justify-center mb-4 font-black text-xl shadow-xs">
                3
              </div>
              <h3 className="font-black text-base text-[#1C1814] mb-2">
                Code de sécurité
              </h3>
              <p className="text-xs text-[#5C5343] leading-relaxed">
                Le destinataire communique son code à 4 chiffres pour valider la livraison.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Driver CTA Banner */}
      <section className="py-12 bg-[#1C1814] text-white rounded-3xl mx-4 mb-12 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#FA7410]/20 blur-3xl rounded-full pointer-events-none" />
        <div className="container max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
          <div className="flex flex-col gap-2 text-center md:text-left">
            <span className="text-xs font-black uppercase tracking-wider text-[#FA7410]">
              Rejoignez la flotte FindLiv
            </span>
            <h2 className="text-2xl sm:text-3xl font-black">
              Vous avez une moto ou un véhicule à Abidjan ?
            </h2>
            <p className="text-sm text-neutral-400 max-w-lg">
              Recevez des missions directement sur votre mobile et bénéficiez de revenus hebdomadaires garantis.
            </p>
          </div>
          <Link href="/livreur/onboarding">
            <button className="liquid-amber-button h-12 px-6 rounded-2xl text-white font-black text-sm shrink-0 cursor-pointer">
              Postuler comme livreur
            </button>
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
