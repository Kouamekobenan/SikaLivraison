"use client";

import * as React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { toast } from "sonner";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";
import { adminApi, ordersApi } from "../../../../lib/api/client";
import { formatXOF } from "../../../../lib/utils/format-xof";
import { Order } from "../../../../types/order";
import { ArrowLeft, ExternalLink, XCircle, Bike } from "lucide-react";

export default function AdminOrderDetailPage() {
  const params = useParams();
  const orderId = params?.id as string;

  const [order, setOrder] = React.useState<Order | null>(null);
  const [riders, setRiders] = React.useState<any[]>([]);
  const [selectedRiderId, setSelectedRiderId] = React.useState("");
  const [loading, setLoading] = React.useState(true);
  const [assigning, setAssigning] = React.useState(false);
  const [cancelling, setCancelling] = React.useState(false);

  const loadOrder = React.useCallback(async () => {
    if (!orderId) return;
    setLoading(true);
    try {
      const [orderData, ridersList] = await Promise.all([
        ordersApi.getById(orderId).catch(() => ordersApi.track(orderId)),
        adminApi.listRiders().catch(() => []),
      ]);
      setOrder(orderData);
      setRiders(ridersList || []);
      if (orderData?.rider?.id) {
        setSelectedRiderId(orderData.rider.id);
      } else if (ridersList?.length > 0) {
        setSelectedRiderId(ridersList[0].id);
      }
    } catch {
      setOrder(null);
    } finally {
      setLoading(false);
    }
  }, [orderId]);

  React.useEffect(() => {
    loadOrder();
  }, [loadOrder]);

  const handleAssignRider = async () => {
    if (!order || !selectedRiderId) return;
    setAssigning(true);
    try {
      await adminApi.assignRider(order.id, selectedRiderId);
      toast.success("Livreur assigné avec succès !");
      await loadOrder();
    } catch (err: any) {
      toast.error(err?.message || "Impossible d'assigner ce livreur.");
    } finally {
      setAssigning(false);
    }
  };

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
            <div className="pt-2 space-y-4">
              {riders.length > 0 && (
                <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8DEC9] space-y-2.5">
                  <label className="text-xs font-extrabold text-[#121115] flex items-center gap-1.5">
                    <Bike className="w-4 h-4 text-[#E52E2D]" />
                    <span>Dispatch manuel — Assigner un livreur</span>
                  </label>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <select
                      value={selectedRiderId}
                      onChange={(e) => setSelectedRiderId(e.target.value)}
                      className="flex-1 h-10 px-3 rounded-xl bg-white border border-[#E8DEC9] text-xs font-bold text-[#121115]"
                    >
                      {riders.map((r) => (
                        <option key={r.id} value={r.id}>
                          {r.user?.name || "Livreur"} ({r.isOnline ? "En ligne" : "Hors ligne"} •{" "}
                          {r.vehicleType} {r.plateNumber || ""})
                        </option>
                      ))}
                    </select>
                    <Button
                      size="sm"
                      onClick={handleAssignRider}
                      disabled={assigning || !selectedRiderId}
                      className="h-10 px-4 text-xs"
                    >
                      {assigning ? "Attribution..." : "Assigner ce livreur"}
                    </Button>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap gap-3">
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
            </div>
          )}
        </div>
      )}
    </div>
  );
}
