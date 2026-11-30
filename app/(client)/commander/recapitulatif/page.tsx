"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "../../../../components/ui/button";
import { useAuth } from "../../../../context/auth-context";
import { ordersApi, rememberTrackingAndCode } from "../../../../lib/api/client";
import { formatXOF } from "../../../../lib/utils/format-xof";
import {
  CheckCircle2,
  ArrowLeft,
  Banknote,
  Smartphone,
  User,
} from "lucide-react";

type JekoChannelChoice = "WAVE" | "ORANGE" | "MTN" | "MOOV" | "DJAMO";

export default function OrderRecapPage() {
  const router = useRouter();
  const { user } = useAuth();

  const [paymentMode, setPaymentMode] = React.useState<"CASH" | "JEKO">("CASH");
  const [jekoChannel, setJekoChannel] = React.useState<JekoChannelChoice>("WAVE");
  const [payerSide, setPayerSide] = React.useState<"PICKUP" | "DROPOFF">("DROPOFF");
  const [draft, setDraft] = React.useState<any>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  React.useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = sessionStorage.getItem("findliv_draft_order");
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          setDraft(parsed);
          if (parsed.paymentMethod === "JEKO" || parsed.paymentMethod === "MOBILE_MONEY") {
            setPaymentMode("JEKO");
          }
        } catch {
          // ignore
        }
      }
    }
  }, []);

  const price = draft?.price || 1500;
  const pickup = draft?.pickup || {
    commune: "Hub Gares Routières",
    address: "Guichet Bagages Gare UTB Daloa",
    landmark: "Face au grand carrefour des cars",
    contactName: "Chef de Gare UTB",
    contactPhone: "+225 07 48 77 82 81",
  };
  const dropoff = draft?.dropoff || {
    commune: "Tazibouo & Université",
    address: "Cité Universitaire UJLoG",
    landmark: "Près du portail principal",
    contactName: "Kouadio Michel",
    contactPhone: "+225 07 48 77 82 81",
  };

  const handleConfirm = async () => {
    setIsSubmitting(true);
    try {
      const created = await ordersApi.create({
        category: draft?.category || "colis",
        customerName: user?.name || dropoff.contactName || "Client FindLiv",
        customerPhone: user?.phone || pickup.contactPhone,
        busCompany: draft?.busCompany,
        waybillCode: draft?.waybillCode,
        pickup: {
          commune: pickup.commune,
          address: pickup.address,
          landmark: pickup.landmark,
          contactName: pickup.contactName,
          contactPhone: pickup.contactPhone,
        },
        dropoff: {
          commune: dropoff.commune,
          address: dropoff.address,
          landmark: dropoff.landmark,
          contactName: dropoff.contactName,
          contactPhone: dropoff.contactPhone,
        },
        packageDetails: {
          title: draft?.packageTitle || "Livraison Express",
          isFragile: Boolean(draft?.isFragile),
          urgent: Boolean(draft?.isUrgent),
        },
        paymentMethod: paymentMode,
        payerSide,
        ...(paymentMode === "JEKO" ? { jekoChannel } : {}),
      });

      rememberTrackingAndCode(created.trackingNumber, created.deliveryCode);
      if (typeof window !== "undefined") {
        sessionStorage.removeItem("findliv_draft_order");
      }

      toast.success(
        `Commande ${created.trackingNumber} confirmée ! Code de remise : ${created.deliveryCode}`
      );

      const redirectUrl = (created.payment as any)?.redirectUrl as string | undefined;
      if (paymentMode === "JEKO" && redirectUrl && !redirectUrl.includes("simulated=true")) {
        window.location.href = redirectUrl;
        return;
      }

      router.push(`/suivi/${created.trackingNumber}`);
    } catch (err: any) {
      toast.error(err?.message || "Erreur lors de l’enregistrement de la commande.");
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container max-w-2xl mx-auto px-4 py-8">
      <Link
        href="/commander"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5C5343] hover:text-[#1C1814] mb-4"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Modifier la commande</span>
      </Link>

      <div className="mb-6">
        <span className="text-xs font-extrabold uppercase tracking-wider text-[#E52E2D]">
          Course Sika / FindLiv
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#121115]">
          Récapitulatif de la course
        </h1>
        <p className="text-sm text-[#4A463D] mt-1">
          Vérifiez les informations avant d&apos;envoyer la demande aux livreurs en ligne.
        </p>
      </div>

      <div className="space-y-6">
        {/* Route Card */}
        <div className="bg-white rounded-3xl p-6 border border-[#E8DEC9] shadow-sm space-y-5">
          <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#7D725E] pb-2 border-b border-[#E8DEC9]">
            Itinéraire de la mission
          </h2>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#E52E2D] text-white flex items-center justify-center font-black text-sm shrink-0">
                A
              </div>
              <div className="flex-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#E52E2D]">
                  Enlèvement (Article)
                </span>
                <p className="font-extrabold text-sm text-[#1C1814]">
                  {pickup.commune} — {pickup.address}
                </p>
                {pickup.landmark && (
                  <p className="text-xs text-[#5C5343] mt-0.5">
                    Repère : {pickup.landmark}
                  </p>
                )}
                <p className="text-xs font-semibold text-[#7D725E] mt-1 flex items-center gap-1">
                  <User className="w-3.5 h-3.5" />
                  {pickup.contactName} ({pickup.contactPhone})
                </p>
              </div>
            </div>

            <div className="ml-4 border-l-2 border-dashed border-[#E8DEC9] h-6" />

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#2E8B57] text-white flex items-center justify-center font-black text-sm shrink-0">
                B
              </div>
              <div className="flex-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#2E8B57]">
                  Destinataire
                </span>
                <p className="font-extrabold text-sm text-[#1C1814]">
                  {dropoff.commune} — {dropoff.address}
                </p>
                {dropoff.landmark && (
                  <p className="text-xs text-[#5C5343] mt-0.5">
                    Repère : {dropoff.landmark}
                  </p>
                )}
                <p className="text-xs font-semibold text-[#7D725E] mt-1 flex items-center gap-1">
                  <User className="w-3.5 h-3.5" />
                  {dropoff.contactName} ({dropoff.contactPhone})
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Payment mode */}
        <div className="bg-white rounded-3xl p-6 border border-[#E8DEC9] shadow-sm space-y-4">
          <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#7D725E]">
            Mode de règlement (Espèces ou Jèko)
          </h2>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setPaymentMode("CASH")}
              className={`p-4 rounded-2xl border text-left flex items-center gap-3 transition-all cursor-pointer ${
                paymentMode === "CASH"
                  ? "border-[#FA7410] bg-[#FFF4EA] text-[#1C1814] ring-2 ring-[#FA7410]/20 font-bold"
                  : "border-[#E8DEC9] bg-white text-[#5C5343]"
              }`}
            >
              <Banknote className="w-6 h-6 text-[#DE5E06]" />
              <div>
                <span className="text-xs font-extrabold block">Espèces (Cash)</span>
                <span className="text-[11px] text-[#7D725E]">Au livreur direct</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setPaymentMode("JEKO")}
              className={`p-4 rounded-2xl border text-left flex items-center gap-3 transition-all cursor-pointer ${
                paymentMode === "JEKO"
                  ? "border-[#FA7410] bg-[#FFF4EA] text-[#1C1814] ring-2 ring-[#FA7410]/20 font-bold"
                  : "border-[#E8DEC9] bg-white text-[#5C5343]"
              }`}
            >
              <Smartphone className="w-6 h-6 text-[#2F6FB3]" />
              <div>
                <span className="text-xs font-extrabold block">Jèko Mobile Money</span>
                <span className="text-[11px] text-[#7D725E]">Wave, Orange, MTN, Moov</span>
              </div>
            </button>
          </div>

          {paymentMode === "CASH" ? (
            <div className="pt-2">
              <label className="text-xs font-bold text-[#1C1814] block mb-2">
                Qui règle la course en espèces ?
              </label>
              <div className="flex flex-wrap gap-4 text-xs font-semibold text-[#5C5343]">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="payer"
                    checked={payerSide === "PICKUP"}
                    onChange={() => setPayerSide("PICKUP")}
                    className="text-[#FA7410]"
                  />
                  <span>À l&apos;enlèvement (Expéditeur)</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="payer"
                    checked={payerSide === "DROPOFF"}
                    onChange={() => setPayerSide("DROPOFF")}
                    className="text-[#FA7410]"
                  />
                  <span>À la livraison (Destinataire)</span>
                </label>
              </div>
            </div>
          ) : (
            <div className="pt-2 space-y-2">
              <label className="text-xs font-bold text-[#1C1814] block">
                Choisissez votre opérateur Jèko :
              </label>
              <div className="flex flex-wrap gap-2">
                {(["WAVE", "ORANGE", "MTN", "MOOV", "DJAMO"] as JekoChannelChoice[]).map(
                  (ch) => (
                    <button
                      type="button"
                      key={ch}
                      onClick={() => setJekoChannel(ch)}
                      className={`px-3.5 py-2 rounded-xl border text-xs font-extrabold cursor-pointer transition-all ${
                        jekoChannel === ch
                          ? "bg-[#1C1814] text-white border-[#1C1814]"
                          : "bg-[#FAF7F2] text-[#5C5343] border-[#E8DEC9]"
                      }`}
                    >
                      {ch}
                    </button>
                  )
                )}
              </div>
            </div>
          )}
        </div>

        {/* Total & Confirmation */}
        <div className="bg-white rounded-3xl p-6 border border-[#E8DEC9] shadow-sm space-y-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-[#5C5343] font-semibold">Tarif livraison</span>
            <span className="font-extrabold text-[#1C1814]">{formatXOF(price)}</span>
          </div>
          <div className="h-px bg-[#E8DEC9]" />
          <div className="flex items-baseline justify-between">
            <div>
              <span className="text-xs text-[#7A7468] font-bold block">TOTAL À RÉGLER</span>
              <span className="text-3xl font-black text-[#E52E2D]">
                {formatXOF(price)}
              </span>
            </div>
            <span className="text-xs font-semibold text-[#2E8B57] bg-[#E4F4EA] px-2.5 py-1 rounded-full">
              Tarif garanti
            </span>
          </div>

          <Button
            size="lg"
            fullWidth
            onClick={handleConfirm}
            disabled={isSubmitting}
            className="mt-4 gap-2 shadow-md cursor-pointer"
          >
            {isSubmitting ? (
              <span>Transmission de la commande au serveur...</span>
            ) : (
              <>
                <CheckCircle2 className="w-5 h-5" />
                <span>Confirmer et rechercher un livreur</span>
              </>
            )}
          </Button>

          <p className="text-[11px] text-center text-[#7D725E] mt-2">
            Un code secret de sécurité à 4 chiffres sera généré pour la remise.
          </p>
        </div>
      </div>
    </div>
  );
}
