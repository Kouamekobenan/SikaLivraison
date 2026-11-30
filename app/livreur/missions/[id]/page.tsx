"use client";

import * as React from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "../../../../components/ui/button";
import { Badge } from "../../../../components/ui/badge";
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
      toast.success("Statut de la course mis à jour en temps réel !");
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
      toast.success("Livraison validée avec succès ! Vos gains ont été crédités.");
      setTimeout(() => {
        router.push("/livreur");
      }, 1500);
    } catch (err: any) {
      setErrorMsg(err?.message || "Code de sécurité incorrect.");
    } finally {
      setUpdatingStatus(false);
    }
  };

  if (loading) {
    return (
      <div className="container max-w-2xl mx-auto px-4 py-12 text-center text-xs font-bold text-[#5C5343]">
        Chargement de la mission...
      </div>
    );
  }

  if (!mission) {
    return (
      <div className="container max-w-2xl mx-auto px-4 py-12 text-center space-y-3">
        <p className="text-sm font-bold text-[#1C1814]">Mission introuvable</p>
        <Link href="/livreur">
          <Button size="sm">Retour au tableau de bord</Button>
        </Link>
      </div>
    );
  }

  const isPickedUpOrLater =
    mission.status === "PICKED_UP" ||
    mission.status === "DELIVERY_IN_PROGRESS" ||
    mission.status === "DELIVERED";

  return (
    <div className="container max-w-2xl mx-auto px-4 py-6">
      <Link
        href="/livreur"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5C5343] hover:text-[#1C1814] mb-4"
      >
        <ChevronLeft className="w-4 h-4" />
        <span>Retour au tableau de bord</span>
      </Link>

      <div className="flex items-center justify-between mb-4">
        <div>
          <span className="text-xs font-bold text-[#DE5E06] uppercase tracking-wider">
            Mission {mission.trackingNumber} • {mission.status}
          </span>
          <h1 className="text-2xl font-black text-[#1C1814]">
            {mission.packageDetails.title}
          </h1>
        </div>
        <span className="text-xl font-black text-[#DE5E06]">
          {formatXOF(mission.pricing.priceXOF)}
        </span>
      </div>

      <div className="space-y-6">
        {/* Step 1: Pickup Info */}
        <div className="bg-white rounded-3xl p-6 border border-[#E8DEC9] shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#E8DEC9]">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-[#FA7410] text-[#1C1814] flex items-center justify-center font-bold text-xs">
                A
              </div>
              <h2 className="font-extrabold text-sm text-[#1C1814]">
                1. Point d&apos;enlèvement
              </h2>
            </div>
            {isPickedUpOrLater ? (
              <CheckCircle2 className="w-5 h-5 text-[#2E8B57]" />
            ) : (
              <Badge variant="warning">À effectuer</Badge>
            )}
          </div>

          <div className="text-xs space-y-1">
            <p className="font-bold text-[#1C1814]">
              {mission.pickup.commune} — {mission.pickup.address}
            </p>
            {mission.pickup.landmark && (
              <p className="text-[#5C5343]">Repère : {mission.pickup.landmark}</p>
            )}
            <p className="text-[#7D725E]">
              Contact : {mission.pickup.contactName} ({mission.pickup.contactPhone})
            </p>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            <a
              href={`tel:${mission.pickup.contactPhone}`}
              className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-xl bg-[#FAF7F2] border border-[#E8DEC9] text-[#1C1814] font-bold text-xs"
            >
              <Phone className="w-3.5 h-3.5 text-[#DE5E06]" />
              <span>Appeler Point A</span>
            </a>

            {mission.status === "ASSIGNED" && (
              <Button
                size="sm"
                disabled={updatingStatus}
                onClick={() => handleAdvanceStatus("PICKUP_IN_PROGRESS")}
              >
                Je suis en route vers le retrait (A)
              </Button>
            )}

            {mission.status === "PICKUP_IN_PROGRESS" && (
              <Button
                size="sm"
                disabled={updatingStatus}
                onClick={() => handleAdvanceStatus("PICKED_UP")}
              >
                Confirmer : Article récupéré !
              </Button>
            )}
          </div>
        </div>

        {/* Step 2: Destination & Delivery Validation */}
        <div className="bg-white rounded-3xl p-6 border-2 border-[#2E8B57] shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#E8DEC9]">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-[#2E8B57] text-white flex items-center justify-center font-bold text-xs">
                B
              </div>
              <h2 className="font-extrabold text-sm text-[#1C1814]">
                2. Remise au destinataire
              </h2>
            </div>
            <Badge variant={mission.status === "DELIVERED" ? "success" : "warning"}>
              {mission.status === "DELIVERED" ? "Livré" : "Destination"}
            </Badge>
          </div>

          <div className="text-xs space-y-1">
            <p className="font-bold text-[#1C1814]">
              {mission.dropoff.commune} — {mission.dropoff.address}
            </p>
            {mission.dropoff.landmark && (
              <p className="text-[#5C5343]">Repère : {mission.dropoff.landmark}</p>
            )}
            <p className="text-[#7D725E]">
              Destinataire : {mission.dropoff.contactName} ({mission.dropoff.contactPhone})
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={`tel:${mission.dropoff.contactPhone}`}
              className="flex-1 inline-flex items-center justify-center gap-2 h-11 px-4 rounded-xl bg-[#2E8B57] text-white font-bold text-xs hover:bg-[#257347] transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>Appeler destinataire</span>
            </a>
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(
                mission.dropoff.address + ", " + mission.dropoff.commune
              )}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 h-11 px-4 rounded-xl bg-[#F4ECDB] text-[#1C1814] font-bold text-xs hover:bg-[#E8DEC9] transition-colors"
            >
              <Navigation className="w-4 h-4 text-[#DE5E06]" />
              <span>Itinéraire GPS</span>
            </a>
          </div>

          {mission.status === "PICKED_UP" && (
            <div className="pt-2">
              <Button
                fullWidth
                size="md"
                disabled={updatingStatus}
                onClick={() => handleAdvanceStatus("DELIVERY_IN_PROGRESS")}
              >
                Démarrer le trajet vers le destinataire (B)
              </Button>
            </div>
          )}

          {/* Code verification form */}
          {(mission.status === "PICKED_UP" ||
            mission.status === "DELIVERY_IN_PROGRESS" ||
            mission.status === "DELIVERED") && (
            <div className="mt-4 pt-4 border-t border-[#E8DEC9] bg-[#FBF5E8] -mx-6 -mb-6 p-6 rounded-b-3xl">
              <h3 className="text-xs font-black uppercase tracking-wider text-[#1C1814] flex items-center gap-1.5 mb-2">
                <ShieldCheck className="w-4 h-4 text-[#DE5E06]" />
                <span>Validation par code secret à 4 chiffres</span>
              </h3>
              <p className="text-xs text-[#5C5343] mb-4">
                Demandez le code secret au destinataire pour clôturer la mission et créditer votre portefeuille.
              </p>

              {success || mission.status === "DELIVERED" ? (
                <div className="p-4 rounded-2xl bg-[#E4F4EA] border border-[#A3D9B5] text-center text-xs font-bold text-[#2E8B57] flex items-center justify-center gap-2">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Mission validée et clôturée avec succès !</span>
                </div>
              ) : (
                <form onSubmit={handleValidateDelivery} className="space-y-3">
                  <div className="flex gap-3">
                    <input
                      type="text"
                      inputMode="numeric"
                      maxLength={4}
                      placeholder="Code à 4 chiffres"
                      value={enteredCode}
                      onChange={(e) => setEnteredCode(e.target.value.replace(/\D/g, ""))}
                      required
                      className="flex-1 h-12 px-4 rounded-xl bg-white border border-[#E8DEC9] text-center text-lg font-black tracking-widest text-[#1C1814] focus:outline-none focus:ring-2 focus:ring-[#FA7410]"
                    />
                    <Button type="submit" size="md" disabled={updatingStatus} className="px-6 font-bold">
                      {updatingStatus ? "..." : "Valider"}
                    </Button>
                  </div>
                  {errorMsg && (
                    <p className="text-xs font-semibold text-[#D64545] flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {errorMsg}
                    </p>
                  )}
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
