"use client";

import * as React from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import {
  CATEGORIES,
  Category,
  mergeCategoriesWithLocalAssets,
} from "../../../config/categories";
import { ZONES_DALOA, Commune } from "../../../config/communes-abidjan";
import { useAuth } from "../../../context/auth-context";
import {
  catalogApi,
  ordersApi,
  rememberTrackingAndCode,
} from "../../../lib/api/client";
import { formatXOF } from "../../../lib/utils/format-xof";
import {
  Phone,
  MessageCircle,
  Banknote,
  Smartphone,
  Clock,
  ArrowRight,
  LocateFixed,
} from "lucide-react";

const BUS_COMPANIES = ["Gare UTB", "Gare SBTA", "Gare CTE", "Gare CKS", "Autre"];
type JekoChannelChoice = "WAVE" | "ORANGE" | "MTN" | "MOOV" | "DJAMO";

const SHORT_LABELS: Record<string, string> = {
  colis: "Colis",
  repas: "Repas",
  pharmacie: "Pharmacie",
  courses: "Courses",
  gares: "Retrait gare",
  documents: "Documents",
};

function CommanderContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user } = useAuth();
  const initialCategory = searchParams.get("category") || "colis";

  const [categories, setCategories] = React.useState<Category[]>(CATEGORIES);
  const [zones, setZones] = React.useState<Commune[]>(ZONES_DALOA);

  const [selectedCategory, setSelectedCategory] = React.useState(initialCategory);
  const [busCompany, setBusCompany] = React.useState("Gare UTB");
  const [waybillCode, setWaybillCode] = React.useState("");

  // Trajet A -> B
  const [pickupZone, setPickupZone] = React.useState(
    initialCategory === "gares" ? "gares" : "centre-marche"
  );
  const [pickupLandmark, setPickupLandmark] = React.useState("");
  const [pickupCoords, setPickupCoords] = React.useState<{
    lat: number;
    lng: number;
  } | null>(null);
  const [dropoffZone, setDropoffZone] = React.useState("tazibouo");
  const [dropoffLandmark, setDropoffLandmark] = React.useState("");
  const [dropoffCoords, setDropoffCoords] = React.useState<{
    lat: number;
    lng: number;
  } | null>(null);
  const [locatingTarget, setLocatingTarget] = React.useState<"A" | "B" | null>(null);

  // Contact & détails essentiels
  const [customerPhone, setCustomerPhone] = React.useState("");
  const [samePhone, setSamePhone] = React.useState(true);
  const [dropoffPhone, setDropoffPhone] = React.useState("");
  const [packageTitle, setPackageTitle] = React.useState("");
  const [isUrgent, setIsUrgent] = React.useState(false);
  const [isFragile, setIsFragile] = React.useState(false);

  // Paiement
  const [paymentMethod, setPaymentMethod] = React.useState<"CASH" | "JEKO">("CASH");
  const [payerSide, setPayerSide] = React.useState<"PICKUP" | "DROPOFF">("DROPOFF");
  const [jekoChannel, setJekoChannel] = React.useState<JekoChannelChoice>("WAVE");

  const [quote, setQuote] = React.useState<{
    priceXOF: number;
    distanceKm: number;
    estimatedMinutes: number;
  } | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const categoryParam = searchParams.get("category");

  // Synchronise uniquement lorsque le paramètre URL ?category= change
  React.useEffect(() => {
    if (categoryParam) {
      setSelectedCategory(categoryParam);
      if (categoryParam === "gares") {
        setPickupZone("gares");
      }
    }
  }, [categoryParam]);

  const handleSelectCategory = (slug: string) => {
    setSelectedCategory(slug);
    if (slug === "gares") {
      setPickupZone("gares");
    } else if (pickupZone === "gares") {
      setPickupZone("centre-marche");
    }
    router.replace(`/commander?category=${encodeURIComponent(slug)}`, {
      scroll: false,
    });
  };

  // Charge le catalogue et les zones depuis l'API
  React.useEffect(() => {
    catalogApi
      .listCategories()
      .then((cats) => {
        setCategories(mergeCategoriesWithLocalAssets(cats));
      })
      .catch(() => {});

    catalogApi
      .listZones("Daloa")
      .then((z) => {
        if (Array.isArray(z) && z.length > 0) {
          setZones(
            z.map((item: any) => ({
              id: item.slug,
              name: item.name,
              popularQuartiers: item.popularQuartiers || [],
            }))
          );
        }
      })
      .catch(() => {});
  }, []);

  // Pré-remplit le numéro si connecté
  React.useEffect(() => {
    if (user?.phone && !customerPhone) {
      setCustomerPhone(user.phone);
    }
  }, [user, customerPhone]);

  React.useEffect(() => {
    if (selectedCategory === "gares") {
      setPickupZone("gares");
    }
  }, [selectedCategory]);

  // Calcul dynamique du tarif
  React.useEffect(() => {
    let active = true;
    catalogApi
      .estimatePrice({
        categorySlug: selectedCategory,
        pickupZone,
        dropoffZone,
        ...(pickupCoords ? { pickupLat: pickupCoords.lat, pickupLng: pickupCoords.lng } : {}),
        ...(dropoffCoords ? { dropoffLat: dropoffCoords.lat, dropoffLng: dropoffCoords.lng } : {}),
        isUrgent,
        isFragile,
      })
      .then((res) => {
        if (active) {
          setQuote({
            priceXOF: res.priceXOF,
            distanceKm: res.distanceKm,
            estimatedMinutes: res.estimatedMinutes,
          });
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [selectedCategory, pickupZone, dropoffZone, pickupCoords, dropoffCoords, isUrgent, isFragile]);

  const handleUseCurrentGps = (target: "A" | "B") => {
    if (typeof navigator === "undefined" || !("geolocation" in navigator)) {
      toast.error("La géolocalisation n'est pas disponible sur cet appareil.");
      return;
    }
    setLocatingTarget(target);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords = {
          lat: Number(pos.coords.latitude.toFixed(6)),
          lng: Number(pos.coords.longitude.toFixed(6)),
        };
        if (target === "A") {
          setPickupCoords(coords);
          if (!pickupLandmark.trim()) {
            setPickupLandmark("Ma position GPS actuelle");
          }
        } else {
          setDropoffCoords(coords);
          if (!dropoffLandmark.trim()) {
            setDropoffLandmark("Ma position GPS actuelle");
          }
        }
        toast.success(`Position GPS enregistrée pour le point ${target}.`);
        setLocatingTarget(null);
      },
      () => {
        toast.error("Impossible d'obtenir votre position GPS. Vérifiez les autorisations.");
        setLocatingTarget(null);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const categoryObj =
    categories.find((c) => c.slug === selectedCategory) ||
    CATEGORIES.find((c) => c.slug === selectedCategory) ||
    CATEGORIES[0];

  const isSameZone = pickupZone === dropoffZone;
  const fallbackMinutes = isSameZone ? 15 : 20;
  const fallbackPrice =
    categoryObj.basePrice +
    (isSameZone ? 0 : 500) +
    (isUrgent ? 500 : 0) +
    (isFragile ? 200 : 0);

  const estimatedMinutes = quote?.estimatedMinutes ?? fallbackMinutes;
  const estimatedPrice = quote?.priceXOF ?? fallbackPrice;

  const pickupZoneName =
    zones.find((z) => z.id === pickupZone)?.name || "Centre-Ville & Grand Marché";
  const dropoffZoneName =
    zones.find((z) => z.id === dropoffZone)?.name || "Tazibouo & Université";

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();

    const cleanCustomerPhone = customerPhone.trim();
    const cleanDropoffPhone = samePhone ? cleanCustomerPhone : dropoffPhone.trim();

    if (!cleanCustomerPhone) {
      toast.error("Veuillez indiquer votre numéro de téléphone.");
      return;
    }
    if (!samePhone && !cleanDropoffPhone) {
      toast.error("Veuillez indiquer le numéro du destinataire.");
      return;
    }

    setIsSubmitting(true);
    try {
      const created = await ordersApi.create({
        category: selectedCategory,
        customerName: user?.name || "Client Sika",
        customerPhone: cleanCustomerPhone,
        busCompany: selectedCategory === "gares" ? busCompany : undefined,
        waybillCode:
          selectedCategory === "gares" ? waybillCode.trim() || undefined : undefined,
        pickup: {
          commune: pickupZoneName,
          address:
            selectedCategory === "gares"
              ? `${busCompany}${waybillCode.trim() ? ` — Bordereau ${waybillCode.trim()}` : ""}`
              : pickupLandmark.trim() || pickupZoneName,
          landmark: pickupLandmark.trim() || undefined,
          contactName:
            selectedCategory === "gares"
              ? `Guichet ${busCompany}`
              : user?.name || "Contact départ",
          contactPhone: cleanCustomerPhone,
          ...(pickupCoords ? { lat: pickupCoords.lat, lng: pickupCoords.lng } : {}),
        },
        dropoff: {
          commune: dropoffZoneName,
          address: dropoffLandmark.trim() || dropoffZoneName,
          landmark: dropoffLandmark.trim() || undefined,
          contactName: "Destinataire",
          contactPhone: cleanDropoffPhone,
          ...(dropoffCoords ? { lat: dropoffCoords.lat, lng: dropoffCoords.lng } : {}),
        },
        packageDetails: {
          title:
            packageTitle.trim() ||
            (selectedCategory === "gares"
              ? `Retrait ${busCompany}${waybillCode.trim() ? ` #${waybillCode.trim()}` : ""}`
              : categoryObj.name),
          isFragile,
          urgent: isUrgent,
        },
        paymentMethod,
        payerSide,
        ...(paymentMethod === "JEKO" ? { jekoChannel } : {}),
      });

      rememberTrackingAndCode(created.trackingNumber, created.deliveryCode);
      toast.success(
        `Course ${created.trackingNumber} enregistrée ! Code de remise : ${created.deliveryCode}`
      );

      const redirectUrl = (created.payment as any)?.redirectUrl as string | undefined;
      if (paymentMethod === "JEKO" && redirectUrl && !redirectUrl.includes("simulated=true")) {
        window.location.href = redirectUrl;
        return;
      }

      router.push(`/suivi/${created.trackingNumber}`);
    } catch (err: any) {
      toast.error(
        err?.message || "Impossible d'envoyer la commande. Vérifiez votre connexion."
      );
      setIsSubmitting(false);
    }
  };

  const whatsappFallbackUrl = () => {
    const lines = [
      `*NOUVELLE COURSE SIKA LIVRAISON*`,
      `Service : ${categoryObj.name}`,
      selectedCategory === "gares"
        ? `Gare : ${busCompany}${waybillCode ? ` (Bordereau : ${waybillCode})` : ""}`
        : `Départ : ${pickupZoneName}${pickupLandmark ? ` — ${pickupLandmark}` : ""}`,
      `Livraison : ${dropoffZoneName}${dropoffLandmark ? ` — ${dropoffLandmark}` : ""}`,
      `Téléphone : ${customerPhone || "À préciser"}`,
      `Tarif estimé : ${formatXOF(estimatedPrice)}`,
    ];
    if (packageTitle.trim()) lines.push(`Détail : ${packageTitle.trim()}`);
    return `https://wa.me/2250748778281?text=${encodeURIComponent(lines.join("\n"))}`;
  };

  return (
    <div className="container max-w-xl mx-auto px-4 pt-5 pb-28 md:py-10">
      <div className="mb-4">
        <h1 className="text-xl sm:text-2xl font-black text-[#121115] tracking-tight">
          Commander une course
        </h1>
        <p className="text-xs text-[#7A7468] mt-0.5">
          Renseignez le trajet et votre contact pour envoyer un livreur.
        </p>
      </div>

      <form onSubmit={handleSubmitOrder} className="space-y-4">
        {/* 1. Sélecteur de service (toutes les catégories visibles et cliquables) */}
        <div className="grid grid-cols-3 sm:flex sm:flex-wrap gap-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => handleSelectCategory(cat.slug)}
                className={`flex items-center justify-center sm:justify-start gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-2 rounded-xl border text-[11px] sm:text-xs font-bold cursor-pointer transition-all ${
                  active
                    ? "bg-[#E52E2D] text-white border-[#E52E2D] shadow-xs"
                    : "bg-white text-[#121115] border-[#E8DEC9] hover:border-[#E52E2D]/50"
                }`}
              >
                <div className="relative w-5 h-5 rounded-md bg-white overflow-hidden shrink-0">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    className="object-contain"
                    sizes="24px"
                  />
                </div>
                <span className="truncate">{SHORT_LABELS[cat.slug] || cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* 2. Itinéraire A -> B */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E8DEC9] space-y-4">
          {/* Départ A */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-[#E52E2D] text-white text-[11px] font-black flex items-center justify-center shrink-0">
                  A
                </span>
                <span className="text-xs font-extrabold text-[#121115]">
                  {selectedCategory === "gares" ? "Gare de retrait" : "Lieu de récupération"}
                </span>
              </div>
              {selectedCategory !== "gares" && (
                <button
                  type="button"
                  onClick={() => handleUseCurrentGps("A")}
                  disabled={locatingTarget === "A"}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-bold cursor-pointer transition-colors ${
                    pickupCoords
                      ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                      : "bg-[#FAF7F2] border-[#E8DEC9] text-[#4A463D] hover:border-[#E52E2D]"
                  }`}
                >
                  <LocateFixed className="w-3 h-3" />
                  <span>
                    {locatingTarget === "A"
                      ? "GPS..."
                      : pickupCoords
                      ? "GPS OK"
                      : "Ma position"}
                  </span>
                </button>
              )}
            </div>

            {selectedCategory === "gares" ? (
              <div className="space-y-2.5 pl-7">
                <div className="flex flex-wrap gap-1.5">
                  {BUS_COMPANIES.map((company) => (
                    <button
                      type="button"
                      key={company}
                      onClick={() => setBusCompany(company)}
                      className={`px-3 py-1.5 rounded-lg border text-xs font-bold cursor-pointer transition-colors ${
                        busCompany === company
                          ? "bg-[#E52E2D] text-white border-[#E52E2D]"
                          : "bg-[#FAF7F2] text-[#4A463D] border-[#E8DEC9]"
                      }`}
                    >
                      {company}
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  placeholder="N° de bordereau ou code de retrait (ex : UTB-4812)"
                  value={waybillCode}
                  onChange={(e) => setWaybillCode(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl bg-[#FAF7F2] border border-[#E8DEC9] text-xs font-semibold text-[#121115] focus:bg-white focus:outline-none focus:border-[#E52E2D]"
                />
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pl-7">
                <select
                  value={pickupZone}
                  onChange={(e) => setPickupZone(e.target.value)}
                  className="w-full h-11 px-3 rounded-xl bg-[#FAF7F2] border border-[#E8DEC9] text-xs font-bold text-[#121115] focus:bg-white focus:outline-none focus:border-[#E52E2D]"
                >
                  {zones.map((z) => (
                    <option key={z.id} value={z.id}>
                      {z.name}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  placeholder="Repère (ex : pharmacie, restaurant, portail...)"
                  value={pickupLandmark}
                  onChange={(e) => setPickupLandmark(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl bg-[#FAF7F2] border border-[#E8DEC9] text-xs text-[#121115] focus:bg-white focus:outline-none focus:border-[#E52E2D]"
                />
              </div>
            )}
          </div>

          <div className="border-t border-[#E8DEC9]/70" />

          {/* Destination B */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-emerald-600 text-white text-[11px] font-black flex items-center justify-center shrink-0">
                  B
                </span>
                <span className="text-xs font-extrabold text-[#121115]">
                  Lieu de livraison
                </span>
              </div>
              <button
                type="button"
                onClick={() => handleUseCurrentGps("B")}
                disabled={locatingTarget === "B"}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-bold cursor-pointer transition-colors ${
                  dropoffCoords
                    ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                    : "bg-[#FAF7F2] border-[#E8DEC9] text-[#4A463D] hover:border-[#E52E2D]"
                }`}
              >
                <LocateFixed className="w-3 h-3" />
                <span>
                  {locatingTarget === "B"
                    ? "GPS..."
                    : dropoffCoords
                    ? "GPS OK"
                    : "Ma position"}
                </span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pl-7">
              <select
                value={dropoffZone}
                onChange={(e) => setDropoffZone(e.target.value)}
                className="w-full h-11 px-3 rounded-xl bg-[#FAF7F2] border border-[#E8DEC9] text-xs font-bold text-[#121115] focus:bg-white focus:outline-none focus:border-[#E52E2D]"
              >
                {zones.map((z) => (
                  <option key={z.id} value={z.id}>
                    {z.name}
                  </option>
                ))}
              </select>
              <input
                type="text"
                placeholder="Repère précis à l'arrivée (ex : Cité U, rue...)"
                value={dropoffLandmark}
                onChange={(e) => setDropoffLandmark(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl bg-[#FAF7F2] border border-[#E8DEC9] text-xs text-[#121115] focus:bg-white focus:outline-none focus:border-[#E52E2D]"
              />
            </div>
          </div>
        </div>

        {/* 3. Contact & Colis */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E8DEC9] space-y-3.5">
          <div>
            <label className="block text-xs font-extrabold text-[#121115] mb-1.5">
              Votre numéro de téléphone *
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-[#7A7468] absolute left-3.5 top-3.5 pointer-events-none" />
              <input
                type="tel"
                inputMode="tel"
                placeholder="07 48 77 82 81"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                required
                className="w-full h-11 pl-10 pr-3.5 rounded-xl bg-[#FAF7F2] border border-[#E8DEC9] text-sm font-bold text-[#121115] focus:bg-white focus:outline-none focus:border-[#E52E2D]"
              />
            </div>
          </div>

          <div>
            <label className="flex items-center gap-2 cursor-pointer select-none text-xs font-semibold text-[#4A463D]">
              <input
                type="checkbox"
                checked={samePhone}
                onChange={(e) => setSamePhone(e.target.checked)}
                className="w-4 h-4 rounded accent-[#E52E2D]"
              />
              <span>Même numéro à appeler à la livraison</span>
            </label>

            {!samePhone && (
              <input
                type="tel"
                inputMode="tel"
                placeholder="Numéro du destinataire (ex : 05 00 00 00 00)"
                value={dropoffPhone}
                onChange={(e) => setDropoffPhone(e.target.value)}
                required
                className="mt-2.5 w-full h-11 px-3.5 rounded-xl bg-[#FAF7F2] border border-[#E8DEC9] text-sm font-bold text-[#121115] focus:bg-white focus:outline-none focus:border-[#E52E2D]"
              />
            )}
          </div>

          <div className="pt-1 border-t border-[#E8DEC9]/60 space-y-2.5">
            <input
              type="text"
              placeholder="Que livre-t-on ? (optionnel : repas, sac, enveloppe...)"
              value={packageTitle}
              onChange={(e) => setPackageTitle(e.target.value)}
              className="w-full h-10 px-3.5 rounded-xl bg-[#FAF7F2] border border-[#E8DEC9] text-xs text-[#121115] focus:bg-white focus:outline-none focus:border-[#E52E2D]"
            />

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setIsUrgent((v) => !v)}
                className={`px-3 py-1.5 rounded-lg border text-[11px] font-bold cursor-pointer transition-colors ${
                  isUrgent
                    ? "bg-[#E52E2D] text-white border-[#E52E2D]"
                    : "bg-[#FAF7F2] text-[#4A463D] border-[#E8DEC9]"
                }`}
              >
                Prioritaire (+500 F)
              </button>
              <button
                type="button"
                onClick={() => setIsFragile((v) => !v)}
                className={`px-3 py-1.5 rounded-lg border text-[11px] font-bold cursor-pointer transition-colors ${
                  isFragile
                    ? "bg-[#E52E2D] text-white border-[#E52E2D]"
                    : "bg-[#FAF7F2] text-[#4A463D] border-[#E8DEC9]"
                }`}
              >
                Colis fragile (+200 F)
              </button>
            </div>
          </div>
        </div>

        {/* 4. Paiement & Confirmation directe */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E8DEC9] space-y-4">
          <div>
            <span className="block text-xs font-extrabold text-[#121115] mb-2">
              Paiement
            </span>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setPaymentMethod("CASH")}
                className={`h-11 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors ${
                  paymentMethod === "CASH"
                    ? "bg-[#E52E2D] text-white border-[#E52E2D]"
                    : "bg-[#FAF7F2] text-[#4A463D] border-[#E8DEC9]"
                }`}
              >
                <Banknote className="w-4 h-4" />
                <span>Espèces</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod("JEKO")}
                className={`h-11 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors ${
                  paymentMethod === "JEKO"
                    ? "bg-[#E52E2D] text-white border-[#E52E2D]"
                    : "bg-[#FAF7F2] text-[#4A463D] border-[#E8DEC9]"
                }`}
              >
                <Smartphone className="w-4 h-4" />
                <span>Mobile Money</span>
              </button>
            </div>

            {paymentMethod === "CASH" ? (
              <div className="flex items-center gap-4 mt-2.5 text-xs font-semibold text-[#4A463D]">
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="radio"
                    name="payerSide"
                    checked={payerSide === "DROPOFF"}
                    onChange={() => setPayerSide("DROPOFF")}
                    className="accent-[#E52E2D]"
                  />
                  <span>Payé à la livraison</span>
                </label>
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="radio"
                    name="payerSide"
                    checked={payerSide === "PICKUP"}
                    onChange={() => setPayerSide("PICKUP")}
                    className="accent-[#E52E2D]"
                  />
                  <span>Payé au départ</span>
                </label>
              </div>
            ) : (
              <div className="flex flex-wrap gap-1.5 mt-2.5">
                {(["WAVE", "ORANGE", "MTN", "MOOV", "DJAMO"] as JekoChannelChoice[]).map(
                  (ch) => (
                    <button
                      type="button"
                      key={ch}
                      onClick={() => setJekoChannel(ch)}
                      className={`px-3 py-1.5 rounded-lg border text-[11px] font-extrabold cursor-pointer ${
                        jekoChannel === ch
                          ? "bg-[#121115] text-white border-[#121115]"
                          : "bg-[#FAF7F2] text-[#4A463D] border-[#E8DEC9]"
                      }`}
                    >
                      {ch}
                    </button>
                  )
                )}
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-[#E8DEC9] flex items-center justify-between">
            <div>
              <span className="text-[11px] font-semibold text-[#7A7468] block">
                Tarif de la course
              </span>
              <span className="text-2xl font-black text-[#E52E2D]">
                {formatXOF(estimatedPrice)}
              </span>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#4A463D] bg-[#FAF7F2] border border-[#E8DEC9] px-2.5 py-1 rounded-lg">
              <Clock className="w-3.5 h-3.5 text-[#E52E2D]" />
              ~{estimatedMinutes} min
            </span>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="liquid-red-button w-full h-12 sm:h-13 rounded-xl text-white font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
          >
            <span>
              {isSubmitting
                ? "Envoi de la commande..."
                : `Confirmer la course • ${formatXOF(estimatedPrice)}`}
            </span>
            {!isSubmitting && <ArrowRight className="w-4 h-4" />}
          </button>

          <div className="text-center pt-1">
            <a
              href={whatsappFallbackUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:underline"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Commander plutôt sur WhatsApp</span>
            </a>
          </div>
        </div>
      </form>
    </div>
  );
}

export default function CommanderPage() {
  return (
    <React.Suspense fallback={<div className="min-h-[60vh]" />}>
      <CommanderContent />
    </React.Suspense>
  );
}
