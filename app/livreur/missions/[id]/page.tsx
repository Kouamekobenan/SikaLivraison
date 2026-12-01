"use client";

import * as React from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "../../../../components/ui/button";
import { Badge } from "../../../../components/ui/badge";
import { ORDER_STATUS_CONFIG } from "../../../../config/order-status";
import { ordersApi, ridersApi } from "../../../../lib/api/client";
import { formatXOF } from "../../../../lib/utils/format-xof";
import { Order } from "../../../../types/order";
import {
  ChevronLeft,
  Phone,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Navigation,
} from "lucide-react";

export default function RiderMissionDetailPage() {
  const params = useParams();
  const router = useRouter();
  const orderId = params?.id as string;

  const [mission, setMission] = React.useState<Order | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [updatingStatus, setUpdatingStatus] = React.useState(false);

  const [enteredCode, setEnteredCode] = React.useState("");
  const [errorMsg, setErrorMsg] = React.useState("");
  const [success, setSuccess] = React.useState(false);

  const loadMission = React.useCallback(async () => {
    if (!orderId) return;
    setLoading(true);
    try {
      const data = await ordersApi.getById(orderId);
      setMission(data);
    } catch (err: any) {
      toast.error(err?.message || "Mission introuvable.");
    } finally {
      setLoading(false);
    }
  }, [orderId]);

  React.useEffect(() => {
    loadMission();
  }, [loadMission]);

  const handleAdvanceStatus = async (
    nextStatus: "PICKUP_IN_PROGRESS" | "PICKED_UP" | "DELIVERY_IN_PROGRESS"
  ) => {
    if (!mission) return;
    setUpdatingStatus(true);
    try {
      const updated = await ridersApi.updateMissionStatus(mission.id, {
        status: nextStatus,
      });
      setMission(updated);
      toast.success("Statut mis à jour !");
    } catch (err: any) {
      toast.error(err?.message || "Impossible de mettre à jour le statut.");
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleValidateDelivery = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mission) return;
    setUpdatingStatus(true);
    setErrorMsg("");
    try {
      await ridersApi.completeDelivery(mission.id, {
        deliveryCode: enteredCode.trim(),
      });
      setSuccess(true);
      toast.success("Livraison validée ! Vos gains ont été crédités.");
      setTimeout(() => {
        router.push("/livreur");
      }, 1400);
    } catch (err: any) {
      setErrorMsg(err?.message || "Code secret incorrect.");
    } finally {
      setUpdatingStatus(false);
    }
  };

  if (loading) {
    return (
      <div className="container max-w-2xl mx-auto px-4 py-12 text-center text-xs font-bold text-[#7A7468]">
        Chargement de la mission...
      </div>
    );
  }

  if (!mission) {
    return (
      <div className="container max-w-2xl mx-auto px-4 py-12 text-center space-y-3">
        <p className="text-sm font-bold text-[#121115]">Mission introuvable</p>
        <Link href="/livreur">
          <Button size="sm">Retour</Button>
        </Link>
      </div>
    );
  }

  const isPickedUpOrLater =
    mission.status === "PICKED_UP" ||
    mission.status === "DELIVERY_IN_PROGRESS" ||
    mission.status === "DELIVERED";

  const statusLabel = ORDER_STATUS_CONFIG[mission.status]?.label || mission.status;

  return (
    <div className="container max-w-2xl mx-auto px-4 py-5 sm:py-8 space-y-5">
      <div className="flex items-center justify-between">
        <Link
          href="/livreur"
          className="inline-flex items-center gap-1 text-xs font-bold text-[#4A463D] hover:text-[#121115]"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Retour</span>
        </Link>
        <Badge variant={mission.status === "DELIVERED" ? "success" : "warning"}>
          {statusLabel}
        </Badge>
      </div>

      {/* En-tête mission */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E8DEC9] flex items-center justify-between gap-3">
        <div>
          <span className="text-xs font-black text-[#E52E2D] block">
            {mission.trackingNumber}
          </span>
          <h1 className="text-lg sm:text-xl font-black text-[#121115]">
            {mission.packageDetails.title}
          </h1>
          <span className="text-xs text-[#7A7468]">
            Paiement : {mission.payment?.method || "CASH"}
          </span>
        </div>
        <div className="text-right shrink-0">
          <span className="text-xl font-black text-[#121115] block">
            {formatXOF(mission.pricing.priceXOF)}
          </span>
          {mission.pricing.riderEarningsXOF && (
            <span className="text-[11px] font-bold text-emerald-700">
              Gain : {formatXOF(mission.pricing.riderEarningsXOF)}
            </span>
          )}
        </div>
      </div>

      {/* Étape 1 : Enlèvement A */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E8DEC9] space-y-3.5">
        <div className="flex items-center justify-between pb-2.5 border-b border-[#E8DEC9]">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-[#E52E2D] text-white flex items-center justify-center font-black text-xs">
              A
            </span>
            <h2 className="font-extrabold text-sm text-[#121115]">
              Lieu de récupération
            </h2>
          </div>
          {isPickedUpOrLater && <CheckCircle2 className="w-5 h-5 text-emerald-600" />}
        </div>

        <div className="text-xs space-y-1">
          <p className="font-bold text-sm text-[#121115]">
            {mission.pickup.commune} — {mission.pickup.address}
          </p>
          {mission.pickup.landmark && (
            <p className="text-[#4A463D]">Repère : {mission.pickup.landmark}</p>
          )}
          <p className="text-[#7A7468]">
            {mission.pickup.contactName} • {mission.pickup.contactPhone}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <a
            href={`tel:${mission.pickup.contactPhone}`}
            className="inline-flex items-center justify-center gap-1.5 h-10 px-3 rounded-xl bg-[#FAF7F2] border border-[#E8DEC9] text-[#121115] font-bold text-xs"
          >
            <Phone className="w-3.5 h-3.5 text-[#E52E2D]" />
            <span>Appeler A</span>
          </a>
          <a
            href={`https://maps.google.com/?q=${encodeURIComponent(
              `${mission.pickup.address}, ${mission.pickup.commune}, Daloa, Côte d'Ivoire`
            )}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-1.5 h-10 px-3 rounded-xl bg-[#FAF7F2] border border-[#E8DEC9] text-[#121115] font-bold text-xs"
          >
            <Navigation className="w-3.5 h-3.5 text-[#E52E2D]" />
            <span>Maps A</span>
          </a>
        </div>

        {mission.status === "ASSIGNED" && (
          <Button
            fullWidth
            size="md"
            disabled={updatingStatus}
            onClick={() => handleAdvanceStatus("PICKUP_IN_PROGRESS")}
          >
            En route vers le point A
          </Button>
        )}

        {mission.status === "PICKUP_IN_PROGRESS" && (
          <Button
            fullWidth
            size="md"
            disabled={updatingStatus}
            onClick={() => handleAdvanceStatus("PICKED_UP")}
          >
            Confirmer : Colis récupéré
          </Button>
        )}
      </div>

      {/* Étape 2 : Livraison B & Code secret */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E8DEC9] space-y-3.5">
        <div className="flex items-center justify-between pb-2.5 border-b border-[#E8DEC9]">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center font-black text-xs">
              B
            </span>
            <h2 className="font-extrabold text-sm text-[#121115]">
              Remise au destinataire
            </h2>
          </div>
          {mission.status === "DELIVERED" && (
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          )}
        </div>

        <div className="text-xs space-y-1">
          <p className="font-bold text-sm text-[#121115]">
            {mission.dropoff.commune} — {mission.dropoff.address}
          </p>
          {mission.dropoff.landmark && (
            <p className="text-[#4A463D]">Repère : {mission.dropoff.landmark}</p>
          )}
          <p className="text-[#7A7468]">
            {mission.dropoff.contactName} • {mission.dropoff.contactPhone}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <a
            href={`tel:${mission.dropoff.contactPhone}`}
            className="inline-flex items-center justify-center gap-1.5 h-10 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Appeler client</span>
          </a>
          <a
            href={`https://maps.google.com/?q=${encodeURIComponent(
              `${mission.dropoff.address}, ${mission.dropoff.commune}, Daloa, Côte d'Ivoire`
            )}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-1.5 h-10 px-3 rounded-xl bg-[#FAF7F2] border border-[#E8DEC9] text-[#121115] font-bold text-xs"
          >
            <Navigation className="w-3.5 h-3.5 text-[#E52E2D]" />
            <span>Maps B</span>
          </a>
        </div>

        {mission.status === "PICKED_UP" && (
          <Button
            fullWidth
            size="md"
            disabled={updatingStatus}
            onClick={() => handleAdvanceStatus("DELIVERY_IN_PROGRESS")}
          >
            En route vers le destinataire (B)
          </Button>
        )}

        {(mission.status === "PICKED_UP" ||
          mission.status === "DELIVERY_IN_PROGRESS" ||
          mission.status === "DELIVERED") && (
          <div className="pt-3 border-t border-[#E8DEC9] space-y-3">
            <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#121115]">
              <ShieldCheck className="w-4 h-4 text-[#E52E2D]" />
              <span>Code secret de remise (4 chiffres)</span>
            </div>

            {success || mission.status === "DELIVERED" ? (
              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-center text-xs font-bold text-emerald-700 flex items-center justify-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>Livraison confirmée et créditée !</span>
              </div>
            ) : (
              <form onSubmit={handleValidateDelivery} className="space-y-2.5">
                <div className="flex gap-2.5">
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={4}
                    placeholder="0000"
                    value={enteredCode}
                    onChange={(e) => setEnteredCode(e.target.value.replace(/\D/g, ""))}
                    required
                    className="flex-1 h-12 px-4 rounded-xl bg-[#FAF7F2] border border-[#E8DEC9] text-center text-lg font-black tracking-[0.3em] text-[#121115] focus:bg-white focus:outline-none focus:border-[#E52E2D]"
                  />
                  <Button
                    type="submit"
                    size="md"
                    disabled={updatingStatus}
                    className="px-5 shrink-0"
                  >
                    {updatingStatus ? "..." : "Valider"}
                  </Button>
                </div>
                {errorMsg && (
                  <p className="text-xs font-semibold text-[#D64545] flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errorMsg}</span>
                  </p>
                )}
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
