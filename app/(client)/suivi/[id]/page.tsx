"use client";

import * as React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { toast } from "sonner";
import { MOCK_ORDERS } from "../../../../data/mock-orders";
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
  Bike,
  Copy,
  ChevronLeft,
  Star,
  XCircle,
} from "lucide-react";

export default function OrderTrackingPage() {
  const params = useParams();
  const trackingParam = (params?.id as string) || "SIKA-8241";

  const { order: liveOrder, riderCoords, isLoading, refresh } = useRealtimeOrder(trackingParam);

  // Fallback sur les données de démo uniquement si c'est une référence mock historique
  const mockFallback = React.useMemo(
    () =>
      MOCK_ORDERS.find(
        (o) =>
          o.trackingNumber.toLowerCase() === trackingParam.toLowerCase() ||
          o.id === trackingParam
      ) || null,
    [trackingParam]
  );

  const order = liveOrder || mockFallback;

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
    if (!liveOrder) return;
    if (!window.confirm("Voulez-vous vraiment annuler cette livraison ?")) return;
    try {
      await ordersApi.cancel(liveOrder.id, "Annulée depuis l’écran de suivi");
      toast.success("Votre commande a été annulée.");
      refresh();
    } catch (err: any) {
      toast.error(err?.message || "Impossible d’annuler cette course.");
    }
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!liveOrder) return;
    setSubmittingReview(true);
    try {
      await ordersApi.review(liveOrder.id, { rating, comment });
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
      <div className="container max-w-3xl mx-auto px-4 py-16 text-center text-sm font-bold text-[#5C5343]">
        Chargement du suivi en direct...
      </div>
    );
  }

  if (!order) {
    return (
      <div className="container max-w-2xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="text-2xl font-black text-[#1C1814]">Commande introuvable</h1>
        <p className="text-xs text-[#5C5343]">
          Aucune course trouvée pour la référence <strong>{trackingParam}</strong>.
        </p>
        <Link href="/commander">
          <Button>Commander une livraison</Button>
        </Link>
      </div>
    );
  }

  const statusMeta = ORDER_STATUS_CONFIG[order.status];
  const steps: { key: OrderStatus; label: string }[] = [
    { key: "PENDING", label: "Recherche" },
    { key: "ASSIGNED", label: "Assigné" },
    { key: "PICKUP_IN_PROGRESS", label: "En route (A)" },
    { key: "PICKED_UP", label: "Récupéré" },
    { key: "DELIVERY_IN_PROGRESS", label: "En livraison (B)" },
    { key: "DELIVERED", label: "Livré" },
  ];

  const currentStepIndex = steps.findIndex((s) => s.key === order.status);
  const canCancel =
    Boolean(liveOrder) &&
    (order.status === "PENDING" || order.status === "ASSIGNED");

  return (
    <div className="container max-w-3xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <Link
          href="/historique"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5C5343] hover:text-[#1C1814]"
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

      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8DEC9] shadow-sm mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E8DEC9]">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#7D725E]">
              Numéro de suivi temps réel
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-[#1C1814]">
              {order.trackingNumber}
            </h1>
            <p className="text-xs text-[#5C5343] mt-0.5">
              {order.packageDetails.title} • {order.pricing.distanceKm} km •{" "}
              <strong className="text-[#DE5E06]">{formatXOF(order.pricing.priceXOF)}</strong>
            </p>
          </div>

          {order.deliveryCode && order.deliveryCode !== "----" && (
            <div className="bg-[#FFF4EA] border-2 border-[#FFA865] rounded-2xl p-3.5 flex items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#DE5E06] block">
                  Code secret de remise
                </span>
                <span className="text-2xl font-black tracking-widest text-[#1C1814]">
                  {order.deliveryCode}
                </span>
                <span className="text-[10px] text-[#7D725E] block">
                  À communiquer au livreur à la réception
                </span>
              </div>
              <button
                onClick={handleCopyCode}
                className="p-2 rounded-xl bg-white border border-[#FFA865] text-[#DE5E06] hover:bg-[#FFA865]/20 cursor-pointer transition-colors"
                title="Copier le code"
              >
                {copied ? (
                  <CheckCircle className="w-5 h-5 text-[#2E8B57]" />
                ) : (
                  <Copy className="w-5 h-5" />
                )}
              </button>
            </div>
          )}
        </div>

        {/* Status Timeline */}
        {order.status !== "CANCELLED" && (
          <div className="py-6">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#7D725E] block mb-4">
              Progression en direct (WebSocket actif)
            </span>
            <div className="relative flex items-center justify-between">
              <div className="absolute left-2 right-2 top-4 -translate-y-1/2 h-1 bg-[#E8DEC9] -z-0" />
              <div
                className="absolute left-2 top-4 -translate-y-1/2 h-1 bg-[#FA7410] -z-0 transition-all duration-500"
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
                          ? "bg-[#FA7410] text-[#1C1814] ring-4 ring-[#FFF4EA] shadow"
                          : isPast
                          ? "bg-[#DE5E06] text-white"
                          : "bg-[#E8DEC9] text-[#7D725E]"
                      }`}
                    >
                      {idx + 1}
                    </div>
                    <span
                      className={`text-[10px] sm:text-xs mt-2 text-center font-semibold max-w-[60px] ${
                        isCurrent
                          ? "text-[#DE5E06] font-bold"
                          : isPast
                          ? "text-[#1C1814]"
                          : "text-[#7D725E]"
                      }`}
                    >
                      {st.label}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 p-3.5 rounded-2xl bg-[#FBF5E8] border border-[#E8DEC9] flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-[#DE5E06] shrink-0" />
                <div className="text-xs">
                  <strong className="text-[#1C1814] block">
                    Statut actuel : {statusMeta.label}
                  </strong>
                  <span className="text-[#5C5343]">{statusMeta.description}</span>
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

        {/* Live GPS Map Box */}
        <div className="rounded-2xl overflow-hidden border border-[#E8DEC9] bg-[#E8DEC9]/30 relative h-52 flex flex-col items-center justify-center text-center p-4">
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#1C1814_1px,transparent_1px)] [background-size:16px_16px]" />

          <div className="relative z-10 flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-full bg-[#FA7410] text-[#1C1814] flex items-center justify-center shadow-lg animate-bounce">
              <Bike className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold text-[#1C1814] bg-white/90 backdrop-blur px-3 py-1 rounded-full shadow-sm">
              {order.status === "DELIVERED"
                ? "Livraison terminée avec succès"
                : order.rider
                ? `Coursier actif • ~${order.pricing.estimatedMinutes} min estimées`
                : "Diffusion aux coursiers disponibles à proximité..."}
            </span>
            <span className="text-[11px] text-[#5C5343]">
              Trajet : {order.pickup.commune} ➔ {order.dropoff.commune}
            </span>
            {riderCoords && (
              <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                GPS Live : {riderCoords.lat.toFixed(4)}, {riderCoords.lng.toFixed(4)}
              </span>
            )}
          </div>
        </div>

        {/* Assigned Rider details */}
        {order.rider && (
          <div className="mt-6 p-4 rounded-2xl bg-white border border-[#E8DEC9] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-[#F4ECDB] border border-[#E8DEC9] flex items-center justify-center text-lg font-black text-[#5C5343]">
                {order.rider.name.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#7D725E]">
                  Votre coursier Pro
                </span>
                <h2 className="font-extrabold text-base text-[#1C1814]">
                  {order.rider.name}
                </h2>
                <div className="flex items-center gap-2 text-xs text-[#5C5343]">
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
              className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-xl bg-[#2E8B57] text-white font-bold text-xs hover:bg-[#257347] transition-colors shadow-sm"
            >
              <Phone className="w-4 h-4" />
              <span>Appeler le livreur</span>
            </a>
          </div>
        )}

        {/* Rating Form when DELIVERED */}
        {liveOrder &&
          order.status === "DELIVERED" &&
          order.rider &&
          !(order as any).review &&
          !reviewSubmitted && (
            <form
              onSubmit={handleSubmitReview}
              className="mt-6 p-5 rounded-2xl bg-[#FFF4EA] border border-[#FFA865] space-y-3"
            >
              <h3 className="text-xs font-black uppercase tracking-wider text-[#DE5E06]">
                Notez la prestation de {order.rider.name}
              </h3>
              <div className="flex items-center gap-2">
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
                          ? "fill-[#FA7410] text-[#FA7410]"
                          : "text-[#D4C7B0]"
                      }`}
                    />
                  </button>
                ))}
              </div>
              <input
                type="text"
                placeholder="Commentaire optionnel (ponctualité, courtoisie...)"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="w-full h-10 px-3 rounded-xl bg-white border border-[#E8DEC9] text-xs"
              />
              <Button type="submit" size="sm" disabled={submittingReview}>
                {submittingReview ? "Envoi..." : "Envoyer mon évaluation"}
              </Button>
            </form>
          )}

        {/* Both Addresses Detailed */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pt-4 border-t border-[#E8DEC9]">
          <div className="p-4 rounded-2xl bg-[#FBF5E8] border border-[#E8DEC9]">
            <span className="font-extrabold text-[#DE5E06] block mb-1">
              📍 Point d&apos;enlèvement (A)
            </span>
            <p className="font-bold text-[#1C1814]">
              {order.pickup.commune} — {order.pickup.address}
            </p>
            {order.pickup.landmark && (
              <p className="text-[#5C5343] mt-0.5">Repère : {order.pickup.landmark}</p>
            )}
            <p className="text-[#7D725E] mt-1">
              Contact : {order.pickup.contactName} ({order.pickup.contactPhone})
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#E4F4EA]/50 border border-[#A3D9B5]">
            <span className="font-extrabold text-[#2E8B57] block mb-1">
              🎯 Point de livraison (B)
            </span>
            <p className="font-bold text-[#1C1814]">
              {order.dropoff.commune} — {order.dropoff.address}
            </p>
            {order.dropoff.landmark && (
              <p className="text-[#5C5343] mt-0.5">Repère : {order.dropoff.landmark}</p>
            )}
            <p className="text-[#7D725E] mt-1">
              Destinataire : {order.dropoff.contactName} ({order.dropoff.contactPhone})
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
