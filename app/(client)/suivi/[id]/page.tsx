"use client";

import * as React from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useParams } from "next/navigation";
import { toast } from "sonner";
import { ORDER_STATUS_CONFIG, OrderStatus } from "../../../../config/order-status";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";
import { useRealtimeOrder } from "../../../../hooks/use-realtime-order";
import { ordersApi } from "../../../../lib/api/client";
import { formatXOF } from "../../../../lib/utils/format-xof";
import {
  Phone,
  CheckCircle,
  Clock,
  Copy,
  ChevronLeft,
  Star,
  XCircle,
} from "lucide-react";

const LiveTrackingMap = dynamic(
  () =>
    import("../../../../components/specials/map-view").then(
      (mod) => mod.LiveTrackingMap
    ),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-56 sm:h-64 rounded-2xl bg-[#FAF7F2] border border-[#E8DEC9] flex items-center justify-center text-xs text-[#7A7468]">
        Chargement de la carte de Daloa...
      </div>
    ),
  }
);

export default function OrderTrackingPage() {
  const params = useParams();
  const trackingParam = (params?.id as string) || "SIKA-8241";

  const { order, riderCoords, isLoading, refresh } = useRealtimeOrder(trackingParam);

  const [copied, setCopied] = React.useState(false);
  const [rating, setRating] = React.useState(5);
  const [comment, setComment] = React.useState("");
  const [submittingReview, setSubmittingReview] = React.useState(false);
  const [reviewSubmitted, setReviewSubmitted] = React.useState(false);

  const handleCopyCode = () => {
    if (!order?.deliveryCode) return;
    navigator.clipboard?.writeText(order.deliveryCode);
    setCopied(true);
    toast.success("Code secret copié !");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCancelOrder = async () => {
    if (!order) return;
    if (!window.confirm("Voulez-vous vraiment annuler cette livraison ?")) return;
    try {
      await ordersApi.cancel(order.id, "Annulée depuis l’écran de suivi");
      toast.success("Votre commande a été annulée.");
      refresh();
    } catch (err: any) {
      toast.error(err?.message || "Impossible d’annuler cette course.");
    }
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!order) return;
    setSubmittingReview(true);
    try {
      await ordersApi.review(order.id, { rating, comment });
      setReviewSubmitted(true);
      toast.success("Merci pour votre note !");
      refresh();
    } catch (err: any) {
      toast.error(err?.message || "Impossible d’enregistrer votre avis.");
    } finally {
      setSubmittingReview(false);
    }
  };

  if (isLoading && !order) {
    return (
      <div className="container max-w-3xl mx-auto px-4 py-16 text-center text-sm font-bold text-[#7A7468]">
        Chargement du suivi en direct...
      </div>
    );
  }

  if (!order) {
    return (
      <div className="container max-w-xl mx-auto px-4 py-16 text-center space-y-4">
        <div className="bg-white rounded-2xl p-8 border border-[#E8DEC9] space-y-3">
          <h1 className="text-xl font-black text-[#121115]">Course introuvable</h1>
          <p className="text-xs text-[#7A7468]">
            Aucune course trouvée pour la référence <strong>{trackingParam}</strong>.
          </p>
          <Link href="/commander" className="inline-block pt-2">
            <Button size="md">Commander une livraison</Button>
          </Link>
        </div>
      </div>
    );
  }

  const statusMeta = ORDER_STATUS_CONFIG[order.status] || ORDER_STATUS_CONFIG.PENDING;
  const steps: { key: OrderStatus; label: string }[] = [
    { key: "PENDING", label: "Recherche" },
    { key: "ASSIGNED", label: "Assigné" },
    { key: "PICKUP_IN_PROGRESS", label: "En route A" },
    { key: "PICKED_UP", label: "Récupéré" },
    { key: "DELIVERY_IN_PROGRESS", label: "En cours B" },
    { key: "DELIVERED", label: "Livré" },
  ];

  const currentStepIndex = Math.max(
    0,
    steps.findIndex((s) => s.key === order.status)
  );
  const canCancel = order.status === "PENDING" || order.status === "ASSIGNED";

  const pickupMapPoint =
    order.pickup.lat != null && order.pickup.lng != null
      ? {
          lat: order.pickup.lat,
          lng: order.pickup.lng,
          label: `Départ : ${order.pickup.commune}`,
        }
      : null;

  const dropoffMapPoint =
    order.dropoff.lat != null && order.dropoff.lng != null
      ? {
          lat: order.dropoff.lat,
          lng: order.dropoff.lng,
          label: `Livraison : ${order.dropoff.commune}`,
        }
      : null;

  const riderMapPoint = riderCoords
    ? {
        lat: riderCoords.lat,
        lng: riderCoords.lng,
        label: order.rider?.name ? `Livreur : ${order.rider.name}` : "Livreur Sika",
      }
    : null;

  return (
    <div className="container max-w-3xl mx-auto px-4 pt-5 pb-28 md:py-8 space-y-5">
      <div className="flex items-center justify-between">
        <Link
          href="/historique"
          className="inline-flex items-center gap-1 text-xs font-bold text-[#4A463D] hover:text-[#121115]"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Mes courses</span>
        </Link>
        <Badge
          variant={
            order.status === "DELIVERED"
              ? "success"
              : order.status === "CANCELLED"
              ? "danger"
              : "warning"
          }
        >
          {statusMeta.label}
        </Badge>
      </div>

      <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-7 border border-[#E8DEC9] space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E8DEC9]">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#7A7468]">
              Suivi en direct
            </span>
            <h1 className="text-2xl font-black text-[#121115]">{order.trackingNumber}</h1>
            <p className="text-xs text-[#4A463D] mt-0.5">
              {order.packageDetails.title} • {order.pricing.distanceKm} km •{" "}
              <strong className="text-[#E52E2D]">{formatXOF(order.pricing.priceXOF)}</strong>
            </p>
          </div>

          {order.deliveryCode && order.deliveryCode !== "----" && (
            <div className="bg-[#FEECEB] border border-[#E52E2D]/30 rounded-2xl p-3.5 flex items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#E52E2D] block">
                  Code secret de remise
                </span>
                <span className="text-2xl font-black tracking-widest text-[#121115]">
                  {order.deliveryCode}
                </span>
                <span className="text-[10px] text-[#7A7468] block">
                  À remettre au livreur à la réception
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopyCode}
                className="p-2 rounded-xl bg-white border border-[#E52E2D]/30 text-[#E52E2D] hover:bg-[#FEECEB] cursor-pointer transition-colors"
                title="Copier le code"
              >
                {copied ? (
                  <CheckCircle className="w-5 h-5 text-emerald-600" />
                ) : (
                  <Copy className="w-5 h-5" />
                )}
              </button>
            </div>
          )}
        </div>

        {/* Status Timeline */}
        {order.status !== "CANCELLED" && (
          <div>
            <div className="relative flex items-center justify-between">
              <div className="absolute left-2 right-2 top-4 -translate-y-1/2 h-1 bg-[#E8DEC9] z-0" />
              <div
                className="absolute left-2 top-4 -translate-y-1/2 h-1 bg-[#E52E2D] z-0 transition-all duration-500"
                style={{
                  width: `${Math.max(
                    0,
                    Math.min(100, (currentStepIndex / (steps.length - 1)) * 100)
                  )}%`,
                }}
              />

              {steps.map((st, idx) => {
                const isPast = idx <= currentStepIndex;
                const isCurrent = idx === currentStepIndex;

                return (
                  <div key={st.key} className="flex flex-col items-center z-10">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-colors ${
                        isCurrent
                          ? "bg-[#E52E2D] text-white ring-4 ring-[#FEECEB]"
                          : isPast
                          ? "bg-[#C71F1E] text-white"
                          : "bg-[#E8DEC9] text-[#7A7468]"
                      }`}
                    >
                      {idx + 1}
                    </div>
                    <span
                      className={`text-[10px] sm:text-xs mt-2 text-center font-semibold max-w-[60px] ${
                        isCurrent
                          ? "text-[#E52E2D] font-bold"
                          : isPast
                          ? "text-[#121115]"
                          : "text-[#7A7468]"
                      }`}
                    >
                      {st.label}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#E8DEC9] flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-[#E52E2D] shrink-0" />
                <div className="text-xs">
                  <strong className="text-[#121115] block">
                    Statut : {statusMeta.label}
                  </strong>
                  <span className="text-[#4A463D]">{statusMeta.description}</span>
                </div>
              </div>

              {canCancel && (
                <button
                  type="button"
                  onClick={handleCancelOrder}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-rose-50 text-rose-700 border border-rose-200 text-xs font-bold hover:bg-rose-100 cursor-pointer shrink-0"
                >
                  <XCircle className="w-3.5 h-3.5" />
                  <span>Annuler</span>
                </button>
              )}
            </div>
          </div>
        )}

        {/* Carte Interactive OpenStreetMap / Leaflet */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-[#121115]">
              {order.status === "DELIVERED"
                ? "Livraison terminée"
                : order.rider
                ? `Livreur en course • ~${order.pricing.estimatedMinutes} min`
                : "Diffusion aux livreurs disponibles à Daloa"}
            </span>
            {riderCoords && (
              <span className="text-[11px] font-semibold text-emerald-700">
                GPS actif
              </span>
            )}
          </div>
          <LiveTrackingMap
            pickup={pickupMapPoint}
            dropoff={dropoffMapPoint}
            rider={riderMapPoint}
          />
        </div>

        {/* Livreur assigné */}
        {order.rider && (
          <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8DEC9] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-[#E52E2D] text-white flex items-center justify-center text-sm font-black shrink-0">
                {order.rider.name.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#7A7468]">
                  Votre livreur
                </span>
                <h2 className="font-extrabold text-sm sm:text-base text-[#121115]">
                  {order.rider.name}
                </h2>
                <div className="flex items-center gap-2 text-xs text-[#4A463D]">
                  <span>⭐ {order.rider.rating}</span>
                  <span>•</span>
                  <span>
                    {order.rider.vehicleType} {order.rider.plateNumber || ""}
                  </span>
                </div>
              </div>
            </div>

            <a
              href={`tel:${order.rider.phone}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-10 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>Appeler le livreur</span>
            </a>
          </div>
        )}

        {/* Évaluation après livraison */}
        {order.status === "DELIVERED" &&
          order.rider &&
          !(order as any).review &&
          !reviewSubmitted && (
            <form
              onSubmit={handleSubmitReview}
              className="p-4 sm:p-5 rounded-2xl bg-[#FAF7F2] border border-[#E8DEC9] space-y-3"
            >
              <h3 className="text-xs font-black uppercase tracking-wider text-[#121115]">
                Notez la course de {order.rider.name}
              </h3>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    type="button"
                    key={star}
                    onClick={() => setRating(star)}
                    className="p-1 cursor-pointer"
                  >
                    <Star
                      className={`w-6 h-6 ${
                        star <= rating
                          ? "fill-[#E52E2D] text-[#E52E2D]"
                          : "text-[#D3C7AE]"
                      }`}
                    />
                  </button>
                ))}
              </div>
              <input
                type="text"
                placeholder="Commentaire optionnel..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="w-full h-10 px-3 rounded-xl bg-white border border-[#E8DEC9] text-xs"
              />
              <Button type="submit" size="sm" disabled={submittingReview}>
                {submittingReview ? "Envoi..." : "Envoyer mon avis"}
              </Button>
            </form>
          )}

        {/* Détails A / B */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-2 border-t border-[#E8DEC9]">
          <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8DEC9]">
            <span className="font-extrabold text-[#E52E2D] block mb-1">
              Point A — Enlèvement
            </span>
            <p className="font-bold text-[#121115]">
              {order.pickup.commune} — {order.pickup.address}
            </p>
            {order.pickup.landmark && (
              <p className="text-[#4A463D] mt-0.5">Repère : {order.pickup.landmark}</p>
            )}
            <p className="text-[#7A7468] mt-1">
              {order.pickup.contactName} ({order.pickup.contactPhone})
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-200">
            <span className="font-extrabold text-emerald-700 block mb-1">
              Point B — Livraison
            </span>
            <p className="font-bold text-[#121115]">
              {order.dropoff.commune} — {order.dropoff.address}
            </p>
            {order.dropoff.landmark && (
              <p className="text-[#4A463D] mt-0.5">Repère : {order.dropoff.landmark}</p>
            )}
            <p className="text-[#7A7468] mt-1">
              {order.dropoff.contactName} ({order.dropoff.contactPhone})
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
