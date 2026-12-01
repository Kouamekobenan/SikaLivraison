"use client";

import * as React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { toast } from "sonner";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";
import { ordersApi } from "../../../../lib/api/client";
import { formatXOF } from "../../../../lib/utils/format-xof";
import { Order } from "../../../../types/order";
import { ArrowLeft, ExternalLink, XCircle } from "lucide-react";

export default function AdminOrderDetailPage() {
  const params = useParams();
  const orderId = params?.id as string;

  const [order, setOrder] = React.useState<Order | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [cancelling, setCancelling] = React.useState(false);

  const loadOrder = React.useCallback(async () => {
    if (!orderId) return;
    setLoading(true);
    try {
      const data = await ordersApi.getById(orderId);
      setOrder(data);
    } catch {
      try {
        const tracked = await ordersApi.track(orderId);
        setOrder(tracked);
      } catch {
        setOrder(null);
      }
    } finally {
      setLoading(false);
    }
  }, [orderId]);

  React.useEffect(() => {
    loadOrder();
  }, [loadOrder]);

  const handleCancel = async () => {
    if (!order) return;
    const reason = window.prompt(
      "Motif d'annulation de la commande :",
      "Annulée par un administrateur"
    );
    if (reason === null) return;

    setCancelling(true);
    try {
      await ordersApi.cancel(order.id, reason || "Annulée par un administrateur");
      toast.success("Commande annulée avec succès.");
      await loadOrder();
    } catch (err: any) {
      toast.error(err?.message || "Impossible d'annuler cette commande.");
    } finally {
      setCancelling(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <Link
          href="/admin/commandes"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5C5343] hover:text-[#1C1814]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Retour aux commandes</span>
        </Link>

        {order && (
          <Link
            href={`/suivi/${order.trackingNumber}`}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E52E2D] hover:underline"
          >
            <span>Voir le suivi client en direct</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        )}
      </div>

      {loading ? (
        <div className="bg-white rounded-3xl p-8 border border-[#E8DEC9] text-center text-xs text-[#5C5343]">
          Chargement des détails de la commande...
        </div>
      ) : !order ? (
        <div className="bg-white rounded-3xl p-8 border border-[#E8DEC9] text-center space-y-3">
          <p className="text-sm font-bold text-[#1C1814]">Commande introuvable</p>
          <Link href="/admin/commandes">
            <Button size="sm">Retour à la liste</Button>
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-3xl p-6 border border-[#E8DEC9] shadow-sm space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E8DEC9]">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-black text-[#E52E2D] uppercase">
                  {order.trackingNumber}
                </span>
                <Badge
                  variant={
                    order.status === "DELIVERED"
                      ? "success"
                      : order.status === "CANCELLED"
                      ? "danger"
                      : "warning"
                  }
                >
                  {order.status}
                </Badge>
              </div>
              <h1 className="text-2xl font-black text-[#1C1814] mt-1">
                {order.packageDetails.title}
              </h1>
            </div>
            <div className="text-right">
              <span className="text-2xl font-black text-[#E52E2D] block">
                {formatXOF(order.pricing.priceXOF)}
              </span>
              {order.deliveryCode && (
                <span className="text-xs font-bold text-[#5C5343]">
                  Code secret : <strong>{order.deliveryCode}</strong>
                </span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-[#FBF5E8]">
              <strong className="block text-[#E52E2D] mb-1">Enlèvement (Point A)</strong>
              <p className="font-semibold text-[#1C1814]">
                {order.pickup.commune} — {order.pickup.address}
              </p>
              <p className="text-[#7D725E] mt-1">
                {order.pickup.contactName} ({order.pickup.contactPhone})
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#FBF5E8]">
              <strong className="block text-[#2E8B57] mb-1">Destinataire (Point B)</strong>
              <p className="font-semibold text-[#1C1814]">
                {order.dropoff.commune} — {order.dropoff.address}
              </p>
              <p className="text-[#7D725E] mt-1">
                {order.dropoff.contactName} ({order.dropoff.contactPhone})
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DEC9] flex flex-wrap items-center justify-between gap-2 text-xs">
            <div>
              <span className="text-[#7D725E] block">Livreur assigné</span>
              <strong className="text-[#1C1814]">
                {order.rider
                  ? `${order.rider.name} (${order.rider.phone})`
                  : "En attente d'attribution"}
              </strong>
            </div>
            <div>
              <span className="text-[#7D725E] block">Mode de paiement</span>
              <strong className="text-[#1C1814]">
                {order.payment?.method || "CASH"} ({order.payment?.status || "PENDING"})
              </strong>
            </div>
            <div>
              <span className="text-[#7D725E] block">Distance estimée</span>
              <strong className="text-[#1C1814]">
                {order.pricing.distanceKm} km (~{order.pricing.estimatedMinutes} min)
              </strong>
            </div>
          </div>

          {order.status !== "DELIVERED" && order.status !== "CANCELLED" && (
            <div className="pt-2 flex flex-wrap gap-3">
              <Button
                size="sm"
                variant="danger"
                onClick={handleCancel}
                disabled={cancelling}
              >
                <XCircle className="w-4 h-4" />
                <span>{cancelling ? "Annulation..." : "Annuler la commande"}</span>
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
