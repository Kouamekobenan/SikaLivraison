"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { CATEGORIES } from "../../../config/categories";
import { COMMUNES_ABIDJAN } from "../../../config/communes-abidjan";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { formatXOF } from "../../../lib/utils/format-xof";
import {
  Package,
  MapPin,
  ArrowRight,
  ShieldCheck,
  CheckCircle,
  Clock,
  Sparkles,
  Phone,
  User,
} from "lucide-react";

export default function CommanderPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "colis";

  // Form states
  const [selectedCategory, setSelectedCategory] = React.useState(initialCategory);

  // Point A (Enlèvement)
  const [pickupCommune, setPickupCommune] = React.useState("Cocody");
  const [pickupAddress, setPickupAddress] = React.useState("");
  const [pickupLandmark, setPickupLandmark] = React.useState("");
  const [pickupContactName, setPickupContactName] = React.useState("");
  const [pickupContactPhone, setPickupContactPhone] = React.useState("");

  // Point B (Destinataire)
  const [dropoffCommune, setDropoffCommune] = React.useState("Marcory");
  const [dropoffAddress, setDropoffAddress] = React.useState("");
  const [dropoffLandmark, setDropoffLandmark] = React.useState("");
  const [dropoffContactName, setDropoffContactName] = React.useState("");
  const [dropoffContactPhone, setDropoffContactPhone] = React.useState("");

  // Package details
  const [packageTitle, setPackageTitle] = React.useState("");
  const [isFragile, setIsFragile] = React.useState(false);
  const [isUrgent, setIsUrgent] = React.useState(false);

  // Dynamic estimate calculation based on communes
  const currentCategory = CATEGORIES.find((c) => c.slug === selectedCategory) || CATEGORIES[0];
  
  // Basic mock distance & price logic for Abidjan communes
  const isSameCommune = pickupCommune === dropoffCommune;
  const estimatedDistance = isSameCommune ? 4.5 : 10.5;
  const estimatedMinutes = isSameCommune ? 18 : 32;
  const estimatedPrice = currentCategory.basePrice + (isSameCommune ? 500 : 1300) + (isUrgent ? 500 : 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In demo / MVP flow, serialize order to query or sessionStorage and go to recap
    const orderData = {
      category: selectedCategory,
      pickup: {
        commune: pickupCommune,
        address: pickupAddress || "Adresse d'enlèvement",
        landmark: pickupLandmark,
        contactName: pickupContactName || "Contact enlèvement",
        contactPhone: pickupContactPhone || "+225 07 00 00 00",
      },
      dropoff: {
        commune: dropoffCommune,
        address: dropoffAddress || "Adresse de livraison",
        landmark: dropoffLandmark,
        contactName: dropoffContactName || "Destinataire",
        contactPhone: dropoffContactPhone || "+225 05 00 00 00",
      },
      packageTitle: packageTitle || "Colis standard",
      price: estimatedPrice,
      distance: estimatedDistance,
      duration: estimatedMinutes,
    };

    if (typeof window !== "undefined") {
      sessionStorage.setItem("findliv_draft_order", JSON.stringify(orderData));
    }

    router.push("/commander/recapitulatif");
  };

  return (
    <div className="container max-w-4xl mx-auto px-4 py-8">
      <div className="mb-6">
        <span className="text-xs font-extrabold uppercase tracking-wider text-[#DE5E06]">
          Nouvelle course FindLiv
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1C1814]">
          Commander une livraison
        </h1>
        <p className="text-sm text-[#5C5343] mt-1">
          Renseignez le point d&apos;enlèvement et le point de destination avec précision.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Form: Form steps */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* 1. Category selector */}
          <div className="bg-white p-5 rounded-3xl border border-[#E8DEC9] shadow-sm">
            <label className="text-xs font-extrabold uppercase tracking-wider text-[#7D725E] block mb-3">
              1. Type de produit
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {CATEGORIES.map((cat) => (
                <button
                  type="button"
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`p-3 rounded-2xl border text-left flex flex-col justify-between transition-all cursor-pointer ${
                    selectedCategory === cat.slug
                      ? "border-[#FA7410] bg-[#FFF4EA] text-[#1C1814] shadow-sm ring-2 ring-[#FA7410]/20"
                      : "border-[#E8DEC9] bg-white hover:bg-[#FBF5E8] text-[#5C5343]"
                  }`}
                >
                  <span className="text-xs font-bold">{cat.name}</span>
                  <span className="text-[11px] text-[#7D725E] mt-1">
                    dès {cat.basePrice} F
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* 2. Position A: Lieu d'enlèvement */}
          <div className="bg-white p-6 rounded-3xl border border-[#E8DEC9] shadow-sm space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-[#E8DEC9]">
              <div className="w-6 h-6 rounded-full bg-[#FA7410] text-[#1C1814] flex items-center justify-center font-bold text-xs">
                A
              </div>
              <h2 className="font-extrabold text-base text-[#1C1814]">
                Lieu d&apos;enlèvement (Là où se trouve le colis)
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5 text-left">
                <label className="text-xs font-bold text-[#1C1814]">
                  Commune d&apos;enlèvement *
                </label>
                <select
                  value={pickupCommune}
                  onChange={(e) => setPickupCommune(e.target.value)}
                  className="w-full h-12 px-3 rounded-xl bg-white border border-[#E8DEC9] text-sm font-medium text-[#1C1814] focus:outline-none focus:ring-2 focus:ring-[#FA7410]"
                >
                  {COMMUNES_ABIDJAN.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <Input
                label="Adresse ou Rue *"
                placeholder="Ex: Deux-Plateaux Vallons, Rue J75"
                value={pickupAddress}
                onChange={(e) => setPickupAddress(e.target.value)}
                required
              />
            </div>

            <Input
              label="Repère visuel (Très important à Abidjan)"
              placeholder="Ex: En face de la pharmacie, portail noir, à côté du pressing"
              value={pickupLandmark}
              onChange={(e) => setPickupLandmark(e.target.value)}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <Input
                label="Nom du contact sur place *"
                placeholder="Ex: M. Koffi / Boutique Nina"
                value={pickupContactName}
                onChange={(e) => setPickupContactName(e.target.value)}
                required
              />
              <Input
                label="Numéro de téléphone *"
                placeholder="Ex: 07 00 00 00 00"
                value={pickupContactPhone}
                onChange={(e) => setPickupContactPhone(e.target.value)}
                required
              />
            </div>
          </div>

          {/* 3. Position B: Lieu de livraison */}
          <div className="bg-white p-6 rounded-3xl border border-[#E8DEC9] shadow-sm space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-[#E8DEC9]">
              <div className="w-6 h-6 rounded-full bg-[#2E8B57] text-white flex items-center justify-center font-bold text-xs">
                B
              </div>
              <h2 className="font-extrabold text-base text-[#1C1814]">
                Destinataire (Là où le colis doit être remis)
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5 text-left">
                <label className="text-xs font-bold text-[#1C1814]">
                  Commune de destination *
                </label>
                <select
                  value={dropoffCommune}
                  onChange={(e) => setDropoffCommune(e.target.value)}
                  className="w-full h-12 px-3 rounded-xl bg-white border border-[#E8DEC9] text-sm font-medium text-[#1C1814] focus:outline-none focus:ring-2 focus:ring-[#FA7410]"
                >
                  {COMMUNES_ABIDJAN.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <Input
                label="Adresse ou Résidence *"
                placeholder="Ex: Zone 4, Rue Pierre et Marie Curie"
                value={dropoffAddress}
                onChange={(e) => setDropoffAddress(e.target.value)}
                required
              />
            </div>

            <Input
              label="Repère visuel destination"
              placeholder="Ex: Près du supermarché Prima, Immeuble vitré bleu"
              value={dropoffLandmark}
              onChange={(e) => setDropoffLandmark(e.target.value)}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <Input
                label="Nom du destinataire *"
                placeholder="Ex: Mme Yao Christine"
                value={dropoffContactName}
                onChange={(e) => setDropoffContactName(e.target.value)}
                required
              />
              <Input
                label="Téléphone du destinataire *"
                placeholder="Ex: 05 00 00 00 00"
                value={dropoffContactPhone}
                onChange={(e) => setDropoffContactPhone(e.target.value)}
                required
              />
            </div>
          </div>

          {/* 4. Colis details */}
          <div className="bg-white p-6 rounded-3xl border border-[#E8DEC9] shadow-sm space-y-4">
            <h2 className="font-extrabold text-base text-[#1C1814] pb-2 border-b border-[#E8DEC9]">
              Détails du colis
            </h2>

            <Input
              label="Description du contenu *"
              placeholder="Ex: Vêtements en sachet, repas chaud, documents..."
              value={packageTitle}
              onChange={(e) => setPackageTitle(e.target.value)}
              required
            />

            <div className="flex flex-wrap gap-4 pt-2">
              <label className="flex items-center gap-2 cursor-pointer select-none text-xs font-semibold text-[#1C1814]">
                <input
                  type="checkbox"
                  checked={isFragile}
                  onChange={(e) => setIsFragile(e.target.checked)}
                  className="w-4 h-4 rounded text-[#FA7410] focus:ring-[#FA7410]"
                />
                <span>Colis fragile (manipuler avec précaution)</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer select-none text-xs font-semibold text-[#1C1814]">
                <input
                  type="checkbox"
                  checked={isUrgent}
                  onChange={(e) => setIsUrgent(e.target.checked)}
                  className="w-4 h-4 rounded text-[#FA7410] focus:ring-[#FA7410]"
                />
                <span>Livraison express prioritaire (+500 FCFA)</span>
              </label>
            </div>
          </div>

        </div>

        {/* Right Sticky Summary Sidebar */}
        <div className="lg:col-span-4">
          <div className="sticky top-24 bg-white p-6 rounded-3xl border border-[#E8DEC9] shadow-sm space-y-5">
            <h3 className="font-extrabold text-lg text-[#1C1814]">
              Estimation du trajet
            </h3>

            <div className="p-4 rounded-2xl bg-[#FBF5E8] border border-[#E8DEC9] space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-[#5C5343] flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#DE5E06]" />
                  Trajet estimé
                </span>
                <span className="font-bold text-[#1C1814]">
                  {pickupCommune} ➔ {dropoffCommune}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[#5C5343] flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#7D725E]" />
                  Durée estimée
                </span>
                <span className="font-bold text-[#1C1814]">
                  ~ {estimatedMinutes} minutes
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[#5C5343]">Distance</span>
                <span className="font-bold text-[#1C1814]">
                  ~ {estimatedDistance} km
                </span>
              </div>
            </div>

            <div className="border-t border-[#E8DEC9] pt-4 flex items-baseline justify-between">
              <div>
                <span className="text-xs text-[#7D725E] font-semibold block">Total estimé</span>
                <span className="text-2xl font-black text-[#DE5E06]">
                  {formatXOF(estimatedPrice)}
                </span>
              </div>
              <span className="text-[11px] font-semibold text-[#2E8B57] bg-[#E4F4EA] px-2 py-1 rounded-lg">
                Espèces à la livraison
              </span>
            </div>

            <Button type="submit" size="lg" fullWidth className="gap-2 shadow-md">
              <span>Continuer vers le récapitulatif</span>
              <ArrowRight className="w-5 h-5" />
            </Button>

            <div className="flex items-center gap-2 text-[11px] text-[#7D725E] pt-2">
              <ShieldCheck className="w-4 h-4 text-[#2E8B57] shrink-0" />
              <span>Attribution rapide à un livreur vérifié à Abidjan</span>
            </div>
          </div>
        </div>

      </form>
    </div>
  );
}

