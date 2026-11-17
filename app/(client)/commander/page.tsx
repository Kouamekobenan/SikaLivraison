"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { CATEGORIES } from "../../../config/categories";
import { ZONES_DALOA } from "../../../config/communes-abidjan";
import { siteConfig } from "../../../config/site";
import { formatXOF } from "../../../lib/utils/format-xof";
import {
  PackageCheck,
  UtensilsCrossed,
  HeartPulse,
  ShoppingCart,
  Bus,
  FileCheck,
  MapPin,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Sparkles,
  Phone,
  MessageCircle,
  Banknote,
  Smartphone,
  ChevronRight,
  Building2,
  Check,
  FileText,
} from "lucide-react";

const ICON_MAP: Record<string, React.ElementType> = {
  PackageCheck,
  UtensilsCrossed,
  HeartPulse,
  ShoppingCart,
  Bus,
  FileCheck,
};

// Quick chips presets for Daloa
const POPULAR_PICKUPS = [
  { label: "Gare UTB", zoneId: "gares", landmark: "Guichet Colis Gare UTB Daloa" },
  { label: "Gare SBTA", zoneId: "gares", landmark: "Guichet Bagages Gare SBTA" },
  { label: "Grand Marché", zoneId: "centre-marche", landmark: "Entrée principale Grand Marché" },
  { label: "Pharmacie de garde", zoneId: "centre-marche", landmark: "Pharmacie du Centre" },
  { label: "Mairie / Préfecture", zoneId: "centre-marche", landmark: "Esplanade de la Préfecture" },
];

const POPULAR_DROPOFFS = [
  { label: "Université UJLoG", zoneId: "tazibouo", landmark: "Portail principal Campus UJLoG" },
  { label: "Tazibouo 2", zoneId: "tazibouo", landmark: "Carrefour Tazibouo" },
  { label: "Kennedy 1", zoneId: "kennedy", landmark: "Pharmacie Kennedy" },
  { label: "Lobia Château", zoneId: "lobia", landmark: "Près du Château d'eau Lobia" },
  { label: "Quartier Marais", zoneId: "marais-soleil", landmark: "Carrefour Marais" },
  { label: "Evêché", zoneId: "eveche", landmark: "Près de la Cathédrale Christ-Roi" },
];

const BUS_COMPANIES = ["Gare UTB", "Gare SBTA", "Gare CTE", "Gare CKS", "Autre / Taxis Brousse"];

export default function CommanderPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "colis";

  // Wizard Step: 1 = Service, 2 = Trajet, 3 = Confirmation
  const [currentStep, setCurrentStep] = React.useState<number>(1);

  // Étape 1 : Service choisi
  const [selectedCategory, setSelectedCategory] = React.useState(initialCategory);

  // Étape 2 : Trajet
  // Spécifique gare
  const [busCompany, setBusCompany] = React.useState("Gare UTB");
  const [waybillCode, setWaybillCode] = React.useState("");

  // Point A (Enlèvement)
  const [pickupZone, setPickupZone] = React.useState("gares");
  const [pickupLandmark, setPickupLandmark] = React.useState("");
  const [pickupPhone, setPickupPhone] = React.useState("");

  // Point B (Livraison)
  const [dropoffZone, setDropoffZone] = React.useState("tazibouo");
  const [dropoffLandmark, setDropoffLandmark] = React.useState("");
  const [dropoffPhone, setDropoffPhone] = React.useState("");
  const [samePhone, setSamePhone] = React.useState(true);

  // Étape 3 : Détails & Paiement
  const [packageTitle, setPackageTitle] = React.useState("");
  const [isUrgent, setIsUrgent] = React.useState(false);
  const [paymentMethod, setPaymentMethod] = React.useState<"CASH" | "MOBILE_MONEY">("CASH");

  // Synchronise le téléphone si même numéro coché
  React.useEffect(() => {
    if (samePhone && pickupPhone) {
      setDropoffPhone(pickupPhone);
    }
  }, [samePhone, pickupPhone]);

  // Si l'utilisateur change la catégorie pour "gares", préconfigurer la zone de départ
  React.useEffect(() => {
    if (selectedCategory === "gares") {
      setPickupZone("gares");
    }
  }, [selectedCategory]);

  // Catégorie sélectionnée
  const categoryObj = CATEGORIES.find((c) => c.slug === selectedCategory) || CATEGORIES[0];

  // Calcul du prix et durée estimée pour Daloa
  const isSameZone = pickupZone === dropoffZone;
  const isGareTrip = selectedCategory === "gares" || pickupZone === "gares";
  const estimatedMinutes = isSameZone ? 15 : isGareTrip ? 20 : 25;
  const estimatedPrice =
    categoryObj.basePrice + (isSameZone ? 0 : 500) + (isUrgent ? 500 : 0);

  // Nom lisible des zones
  const pickupZoneName =
    ZONES_DALOA.find((z) => z.id === pickupZone)?.name || "Centre de Daloa";
  const dropoffZoneName =
    ZONES_DALOA.find((z) => z.id === dropoffZone)?.name || "Tazibouo";

  // Navigation Steps
  const goToStep2 = (slug?: string) => {
    if (slug) setSelectedCategory(slug);
    setCurrentStep(2);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goToStep3 = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pickupPhone && !dropoffPhone) {
      alert("Veuillez renseigner un numéro de téléphone pour joindre le contact.");
      return;
    }
    setCurrentStep(3);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Finalisation en ligne
  const handleFinalOrder = () => {
    const finalOrder = {
      category: selectedCategory,
      pickup: {
        commune: selectedCategory === "gares" ? busCompany : pickupZoneName,
        address: selectedCategory === "gares" ? `Reçu/Bordereau : ${waybillCode || "Non spécifié"}` : pickupLandmark || pickupZoneName,
        landmark: pickupLandmark,
        contactName: selectedCategory === "gares" ? `Guichet ${busCompany}` : "Contact Départ",
        contactPhone: pickupPhone || siteConfig.displayPhone,
      },
      dropoff: {
        commune: dropoffZoneName,
        address: dropoffLandmark || dropoffZoneName,
        landmark: dropoffLandmark,
        contactName: "Destinataire",
        contactPhone: samePhone ? pickupPhone : dropoffPhone || siteConfig.displayPhone,
      },
      packageTitle:
        packageTitle ||
        (selectedCategory === "gares"
          ? `Retrait Colis ${busCompany} #${waybillCode || "Express"}`
          : categoryObj.name),
      price: estimatedPrice,
      distance: isSameZone ? 3.5 : 7.2,
      duration: estimatedMinutes,
      paymentMethod,
    };

    if (typeof window !== "undefined") {
      sessionStorage.setItem("findliv_draft_order", JSON.stringify(finalOrder));
    }

    router.push("/commander/recapitulatif");
  };

  // Génération du lien WhatsApp avec les informations déjà remplies
  const generateWhatsAppOrderUrl = () => {
    const lines = [
      `*NOUVELLE COURSE SIKA LIVRAISON - DALOA* 🏍️`,
      `📦 *Service :* ${categoryObj.name}`,
    ];

    if (selectedCategory === "gares") {
      lines.push(`🚌 *Gare :* ${busCompany}`);
      if (waybillCode) lines.push(`📄 *Bordereau :* ${waybillCode}`);
    } else {
      lines.push(`📍 *Départ :* ${pickupZoneName} (${pickupLandmark || "Repère à préciser"})`);
    }

    lines.push(`🎯 *Livraison :* ${dropoffZoneName} (${dropoffLandmark || "Repère à préciser"})`);
    lines.push(`📞 *Téléphone :* ${pickupPhone || "Mon numéro WhatsApp actuel"}`);
    lines.push(`💰 *Tarif estimé :* ~${formatXOF(estimatedPrice)}`);
    if (packageTitle) lines.push(`📝 *Détail :* ${packageTitle}`);

    return `https://wa.me/2250748778281?text=${encodeURIComponent(lines.join("\n"))}`;
  };

  return (
    <div className="container max-w-3xl mx-auto px-4 py-6 sm:py-10">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E52E2D]/10 text-[#E52E2D] text-xs font-black uppercase tracking-wider mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Commande Express à Daloa</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-[#121115] tracking-tight">
            Commander une livraison
          </h1>
        </div>

        {/* Quick WhatsApp shortcut for instant booking */}
        <a
          href={generateWhatsAppOrderUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold hover:bg-emerald-100 transition-all self-start sm:self-auto"
        >
          <MessageCircle className="w-4 h-4 fill-current text-emerald-600" />
          <span>Ou commander en 1-clic par WhatsApp</span>
        </a>
      </div>

      {/* Stepper Progress Bar */}
      <div className="mb-8 p-3 rounded-2xl bg-white border border-[#E8DEC9] shadow-sm">
        <div className="grid grid-cols-3 gap-2 text-center">
          
          {/* Step 1 */}
          <button
            type="button"
            onClick={() => setCurrentStep(1)}
            className={`flex items-center justify-center gap-2 py-2 px-1 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
              currentStep === 1
                ? "bg-[#E52E2D] text-white shadow-sm"
                : currentStep > 1
                ? "bg-emerald-50 text-emerald-700"
                : "text-[#7A7468] hover:bg-neutral-50"
            }`}
          >
            <span className="w-5 h-5 rounded-full border flex items-center justify-center text-[11px] shrink-0">
              {currentStep > 1 ? <Check className="w-3 h-3 stroke-[3]" /> : "1"}
            </span>
            <span className="truncate">1. Le Service</span>
          </button>

          {/* Step 2 */}
          <button
            type="button"
            onClick={() => setCurrentStep(2)}
            className={`flex items-center justify-center gap-2 py-2 px-1 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
              currentStep === 2
                ? "bg-[#E52E2D] text-white shadow-sm"
                : currentStep > 2
                ? "bg-emerald-50 text-emerald-700"
                : "text-[#7A7468] hover:bg-neutral-50"
            }`}
          >
            <span className="w-5 h-5 rounded-full border flex items-center justify-center text-[11px] shrink-0">
              {currentStep > 2 ? <Check className="w-3 h-3 stroke-[3]" /> : "2"}
            </span>
            <span className="truncate">2. Le Trajet</span>
          </button>

          {/* Step 3 */}
          <button
            type="button"
            onClick={() => {
              if (pickupPhone || dropoffPhone) setCurrentStep(3);
            }}
            className={`flex items-center justify-center gap-2 py-2 px-1 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
              currentStep === 3
                ? "bg-[#E52E2D] text-white shadow-sm"
                : "text-[#7A7468] hover:bg-neutral-50"
            }`}
          >
            <span className="w-5 h-5 rounded-full border flex items-center justify-center text-[11px] shrink-0">
              3
            </span>
            <span className="truncate">3. Validation</span>
          </button>

        </div>
      </div>

      {/* ======================================================== */}
      {/* ÉTAPE 1 : CHOIX DU SERVICE                              */}
      {/* ======================================================== */}
      {currentStep === 1 && (
        <div className="space-y-6 animate-in fade-in duration-300">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-black text-[#121115]">
              Quel service souhaitez-vous commander ?
            </h2>
            <span className="text-xs text-[#7A7468]">6 options disponibles</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CATEGORIES.map((cat) => {
              const IconComp = ICON_MAP[cat.icon] || PackageCheck;
              const isSelected = selectedCategory === cat.slug;

              return (
                <div
                  key={cat.id}
                  onClick={() => goToStep2(cat.slug)}
                  className={`p-5 rounded-3xl border text-left flex flex-col justify-between transition-all duration-200 cursor-pointer group ${
                    isSelected
                      ? "border-[#E52E2D] bg-[#FEECEB]/60 shadow-md ring-2 ring-[#E52E2D]/20"
                      : "border-[#E8DEC9] bg-white hover:border-[#E52E2D]/50 hover:shadow-sm"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-105 ${
                        isSelected
                          ? "bg-[#E52E2D] text-white shadow-sm"
                          : "bg-[#FAF7F2] text-[#E52E2D] border border-[#E8DEC9]"
                      }`}
                    >
                      <IconComp className="w-6 h-6 stroke-[2.2]" />
                    </div>

                    {cat.badge && (
                      <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-[#E52E2D]/10 text-[#E52E2D] border border-[#E52E2D]/20">
                        {cat.badge}
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="text-sm font-black text-[#121115] mb-1 group-hover:text-[#E52E2D] transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-[#7A7468] leading-snug line-clamp-2">
                      {cat.description}
                    </p>
                  </div>

                  <div className="pt-3 mt-3 border-t border-[#E8DEC9]/50 flex items-center justify-between text-xs">
                    <span className="font-extrabold text-[#121115]">
                      Dès {cat.basePrice.toLocaleString()} FCFA
                    </span>
                    <span className="text-[#E52E2D] font-bold inline-flex items-center gap-0.5 group-hover:translate-x-1 transition-transform">
                      <span>Choisir</span>
                      <ChevronRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8DEC9] flex items-center justify-between">
            <span className="text-xs text-[#7A7468]">
              Besoin d&apos;un devis particulier ou hors Daloa ?
            </span>
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold text-[#E52E2D] hover:underline flex items-center gap-1"
            >
              <span>Discuter avec l&apos;équipe</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* ÉTAPE 2 : LE TRAJET SIMPLIFIÉ & INTELLIGENT             */}
      {/* ======================================================== */}
      {currentStep === 2 && (
        <form onSubmit={goToStep3} className="space-y-6 animate-in fade-in duration-300">
          
          {/* Service Banner */}
          <div className="p-3.5 rounded-2xl bg-white border border-[#E8DEC9] flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E52E2D]" />
              <span className="text-xs font-extrabold text-[#121115]">
                {categoryObj.name}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setCurrentStep(1)}
              className="text-xs font-bold text-[#E52E2D] hover:underline"
            >
              Changer
            </button>
          </div>

          {/* 1. Point d'enlèvement / Départ */}
          <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E8DEC9] shadow-sm space-y-4">
            
            <div className="flex items-center gap-2 pb-2 border-b border-[#E8DEC9]">
              <div className="w-7 h-7 rounded-full bg-[#E52E2D] text-white flex items-center justify-center font-black text-xs">
                A
              </div>
              <div>
                <h3 className="font-black text-sm text-[#121115]">
                  {selectedCategory === "gares"
                    ? "Gare de récupération du colis"
                    : "Lieu d'enlèvement (Point de départ)"}
                </h3>
                <p className="text-[11px] text-[#7A7468]">
                  Où le coursier doit-il se rendre en premier ?
                </p>
              </div>
            </div>

            {/* CAS PARTICULIER : RETRAIT EN GARE */}
            {selectedCategory === "gares" ? (
              <div className="space-y-3.5">
                <div>
                  <label className="block text-xs font-extrabold text-[#121115] mb-1.5">
                    Sélectionnez la compagnie de transport :
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {BUS_COMPANIES.map((company) => (
                      <button
                        type="button"
                        key={company}
                        onClick={() => setBusCompany(company)}
                        className={`p-2.5 rounded-xl border text-xs font-bold text-center transition-all cursor-pointer ${
                          busCompany === company
                            ? "bg-[#E52E2D] text-white border-[#E52E2D] shadow-sm"
                            : "bg-[#FAF7F2] text-[#4A463D] border-[#E8DEC9] hover:bg-neutral-100"
                        }`}
                      >
                        {company}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-[#121115] mb-1.5">
                    Numéro de bordereau / Code de retrait du colis :
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: N° UTB-77291 / Code SMS du car"
                    value={waybillCode}
                    onChange={(e) => setWaybillCode(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#E8DEC9] text-xs font-bold text-[#121115] focus:outline-none focus:border-[#E52E2D]"
                  />
                  <p className="text-[11px] text-[#7A7468] mt-1">
                    Le coursier présentera cette référence au guichet bagages.
                  </p>
                </div>
              </div>
            ) : (
              /* CAS STANDARD : QUARTIER + REPÈRE */
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-extrabold text-[#121115] mb-1.5">
                    Quartier de départ à Daloa :
                  </label>
                  <select
                    value={pickupZone}
                    onChange={(e) => setPickupZone(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#E8DEC9] text-xs font-bold text-[#121115] focus:outline-none focus:border-[#E52E2D]"
                  >
                    {ZONES_DALOA.map((z) => (
                      <option key={z.id} value={z.id}>
                        {z.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Quick Chips presets for departure */}
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span className="text-[10px] font-bold text-[#7A7468]">Raccourcis :</span>
                  {POPULAR_PICKUPS.map((preset) => (
                    <button
                      type="button"
                      key={preset.label}
                      onClick={() => {
                        setPickupZone(preset.zoneId);
                        setPickupLandmark(preset.landmark);
                      }}
                      className="px-2.5 py-1 rounded-lg bg-[#FAF7F2] border border-[#E8DEC9] text-[11px] font-bold text-[#4A463D] hover:border-[#E52E2D] hover:text-[#E52E2D] transition-colors cursor-pointer"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-[#121115] mb-1.5">
                    Précision / Repère visuel (Carrefour, commerce, pharmacie...) :
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: En face de la pharmacie, portail bleu, boutique orange..."
                    value={pickupLandmark}
                    onChange={(e) => setPickupLandmark(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#E8DEC9] text-xs font-medium text-[#121115] focus:outline-none focus:border-[#E52E2D]"
                  />
                </div>
              </div>
            )}

            {/* Téléphone de contact */}
            <div className="pt-2">
              <label className="block text-xs font-extrabold text-[#121115] mb-1.5">
                Numéro de téléphone joignable au départ *
              </label>
              <div className="relative">
                <input
                  type="tel"
                  placeholder="Ex : 07 48 77 82 81"
                  value={pickupPhone}
                  onChange={(e) => setPickupPhone(e.target.value)}
                  required
                  className="w-full h-11 px-3.5 pl-10 rounded-xl bg-white border border-[#E8DEC9] text-xs font-bold text-[#121115] focus:outline-none focus:border-[#E52E2D]"
                />
                <Phone className="w-4 h-4 text-[#7A7468] absolute left-3.5 top-3.5 pointer-events-none" />
              </div>
            </div>

          </div>

          {/* 2. Point de livraison / Destination */}
          <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E8DEC9] shadow-sm space-y-4">
            
            <div className="flex items-center gap-2 pb-2 border-b border-[#E8DEC9]">
              <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center font-black text-xs">
                B
              </div>
              <div>
                <h3 className="font-black text-sm text-[#121115]">
                  Lieu de livraison (Point d&apos;arrivée)
                </h3>
                <p className="text-[11px] text-[#7A7468]">
                  Où et à qui le colis doit-il être remis ?
                </p>
              </div>
            </div>

            <div>
              <label className="block text-xs font-extrabold text-[#121115] mb-1.5">
                Quartier de livraison à Daloa :
              </label>
              <select
                value={dropoffZone}
                onChange={(e) => setDropoffZone(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#E8DEC9] text-xs font-bold text-[#121115] focus:outline-none focus:border-[#E52E2D]"
              >
                {ZONES_DALOA.map((z) => (
                  <option key={z.id} value={z.id}>
                    {z.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Quick Chips presets for destination */}
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <span className="text-[10px] font-bold text-[#7A7468]">Raccourcis :</span>
              {POPULAR_DROPOFFS.map((preset) => (
                <button
                  type="button"
                  key={preset.label}
                  onClick={() => {
                    setDropoffZone(preset.zoneId);
                    setDropoffLandmark(preset.landmark);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-[#FAF7F2] border border-[#E8DEC9] text-[11px] font-bold text-[#4A463D] hover:border-[#E52E2D] hover:text-[#E52E2D] transition-colors cursor-pointer"
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <div>
              <label className="block text-xs font-extrabold text-[#121115] mb-1.5">
                Précision / Repère du destinataire :
              </label>
              <input
                type="text"
                placeholder="Ex: Cité U, Bâtiment C, près de la cour du chef, portail vert..."
                value={dropoffLandmark}
                onChange={(e) => setDropoffLandmark(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#E8DEC9] text-xs font-medium text-[#121115] focus:outline-none focus:border-[#E52E2D]"
              />
            </div>

            {/* Option Même Numéro */}
            <div className="pt-2">
              <label className="flex items-center gap-2 cursor-pointer select-none text-xs font-bold text-[#121115]">
                <input
                  type="checkbox"
                  checked={samePhone}
                  onChange={(e) => setSamePhone(e.target.checked)}
                  className="w-4 h-4 rounded text-[#E52E2D] focus:ring-[#E52E2D]"
                />
                <span>C&apos;est le même numéro de contact à la livraison</span>
              </label>

              {!samePhone && (
                <div className="mt-3">
                  <label className="block text-xs font-extrabold text-[#121115] mb-1.5">
                    Numéro du destinataire *
                  </label>
                  <input
                    type="tel"
                    placeholder="Ex : 05 00 00 00 00"
                    value={dropoffPhone}
                    onChange={(e) => setDropoffPhone(e.target.value)}
                    required
                    className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#E8DEC9] text-xs font-bold text-[#121115] focus:outline-none focus:border-[#E52E2D]"
                  />
                </div>
              )}
            </div>

          </div>

          {/* Bottom Actions for Step 2 */}
          <div className="flex items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={() => setCurrentStep(1)}
              className="px-5 py-3 rounded-2xl bg-white border border-[#E8DEC9] text-xs font-extrabold text-[#4A463D] hover:bg-neutral-50 flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Retour</span>
            </button>

            <button
              type="submit"
              className="liquid-red-button px-7 py-3 rounded-2xl text-white text-xs font-black flex items-center gap-2 cursor-pointer shadow-md"
            >
              <span>Voir le récapitulatif</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </form>
      )}

      {/* ======================================================== */}
      {/* ÉTAPE 3 : TICKET DE COURSE & CONFIRMATION               */}
      {/* ======================================================== */}
      {currentStep === 3 && (
        <div className="space-y-6 animate-in fade-in duration-300">
          
          {/* Ticket de Course Moderne */}
          <div className="bg-white rounded-3xl p-6 border-2 border-[#E52E2D]/30 shadow-xl relative overflow-hidden">
            
            {/* Header Ticket */}
            <div className="flex items-center justify-between pb-4 border-b border-dashed border-[#E8DEC9] mb-4">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-[#E52E2D] block">
                  Ticket de course moto
                </span>
                <h3 className="text-lg font-black text-[#121115]">
                  {categoryObj.name}
                </h3>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-[#7A7468] block">Délai estimé</span>
                <span className="text-xs font-black text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md inline-flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  ~{estimatedMinutes} min
                </span>
              </div>
            </div>

            {/* Itinéraire Résumé */}
            <div className="space-y-3.5 mb-5 text-xs">
              
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-[#E52E2D] text-white flex items-center justify-center font-black text-[11px] shrink-0 mt-0.5">
                  A
                </div>
                <div>
                  <span className="text-[10px] text-[#7A7468] block">Départ</span>
                  <p className="font-extrabold text-[#121115]">
                    {selectedCategory === "gares"
                      ? `${busCompany} (Bordereau : ${waybillCode || "Non spécifié"})`
                      : `${pickupZoneName} — ${pickupLandmark || "Sans repère spécifique"}`}
                  </p>
                  <p className="text-[11px] text-[#7A7468]">Tél : {pickupPhone}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center font-black text-[11px] shrink-0 mt-0.5">
                  B
                </div>
                <div>
                  <span className="text-[10px] text-[#7A7468] block">Destination</span>
                  <p className="font-extrabold text-[#121115]">
                    {dropoffZoneName} — {dropoffLandmark || "Sans repère spécifique"}
                  </p>
                  <p className="text-[11px] text-[#7A7468]">
                    Tél : {samePhone ? pickupPhone : dropoffPhone}
                  </p>
                </div>
              </div>

            </div>

            {/* Détail du paquet & options */}
            <div className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#E8DEC9] space-y-2 mb-5">
              <label className="block text-[11px] font-bold text-[#121115]">
                Note rapide pour le livreur (Optionnel) :
              </label>
              <input
                type="text"
                placeholder="Ex : Colis fragile, demander Kouassi à la cour, etc."
                value={packageTitle}
                onChange={(e) => setPackageTitle(e.target.value)}
                className="w-full h-10 px-3 rounded-xl bg-white border border-[#E8DEC9] text-xs text-[#121115] focus:outline-none focus:border-[#E52E2D]"
              />

              <label className="flex items-center gap-2 pt-1 cursor-pointer select-none text-[11px] font-bold text-[#121115]">
                <input
                  type="checkbox"
                  checked={isUrgent}
                  onChange={(e) => setIsUrgent(e.target.checked)}
                  className="w-4 h-4 rounded text-[#E52E2D] focus:ring-[#E52E2D]"
                />
                <span>Course Express Prioritaire (+500 FCFA)</span>
              </label>
            </div>

            {/* Mode de règlement */}
            <div className="mb-5">
              <label className="block text-xs font-black uppercase text-[#7A7468] mb-2">
                Mode de règlement souhaité :
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod("CASH")}
                  className={`p-3 rounded-2xl border text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-all ${
                    paymentMethod === "CASH"
                      ? "border-[#E52E2D] bg-[#FEECEB] text-[#E52E2D] ring-2 ring-[#E52E2D]/20"
                      : "border-[#E8DEC9] bg-white text-[#4A463D] hover:bg-neutral-50"
                  }`}
                >
                  <Banknote className="w-4 h-4" />
                  <span>Espèces à la livraison</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod("MOBILE_MONEY")}
                  className={`p-3 rounded-2xl border text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-all ${
                    paymentMethod === "MOBILE_MONEY"
                      ? "border-emerald-600 bg-emerald-50 text-emerald-700 ring-2 ring-emerald-600/20"
                      : "border-[#E8DEC9] bg-white text-[#4A463D] hover:bg-neutral-50"
                  }`}
                >
                  <Smartphone className="w-4 h-4" />
                  <span>Wave / Mobile Money</span>
                </button>
              </div>
            </div>

            {/* Prix Total */}
            <div className="pt-4 border-t border-[#E8DEC9] flex items-baseline justify-between">
              <div>
                <span className="text-[11px] text-[#7A7468] font-bold block">
                  Total de la course
                </span>
                <span className="text-2xl font-black text-[#E52E2D]">
                  {formatXOF(estimatedPrice)}
                </span>
              </div>
              <div className="text-right">
                <span className="text-[11px] text-emerald-700 font-bold bg-emerald-50 px-2.5 py-1 rounded-lg">
                  Code de sécurité fourni
                </span>
              </div>
            </div>

          </div>

          {/* Validation Options */}
          <div className="space-y-3">
            
            {/* Primary Action: Direct Web Confirmation */}
            <button
              type="button"
              onClick={handleFinalOrder}
              className="liquid-red-button w-full h-13 rounded-2xl text-white font-black text-sm flex items-center justify-center gap-2 cursor-pointer shadow-lg hover:shadow-xl transition-all"
            >
              <CheckCircle2 className="w-5 h-5" />
              <span>Confirmer la livraison & Attribuer un coursier</span>
            </button>

            {/* Secondary Action: Instant WhatsApp Send */}
            <a
              href={generateWhatsAppOrderUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 h-12 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors shadow-md"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>Transmettre cette course directement sur WhatsApp</span>
            </a>

            {/* Back Button */}
            <button
              type="button"
              onClick={() => setCurrentStep(2)}
              className="w-full py-2.5 text-xs font-bold text-[#7A7468] hover:text-[#121115] transition-colors"
            >
              ← Modifier les informations du trajet
            </button>

          </div>

          {/* Reassurance Footer */}
          <div className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#E8DEC9] flex items-center justify-center gap-2 text-xs text-[#4A463D] text-center">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              Chez Sika Livraison, l&apos;efficacité, la rapidité et la confiance font la différence.
            </span>
          </div>

        </div>
      )}

    </div>
  );
}
