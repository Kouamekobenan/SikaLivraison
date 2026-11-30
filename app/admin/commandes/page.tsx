"use client";

import * as React from "react";
import Link from "next/link";
import { Badge } from "../../../components/ui/badge";
import { adminApi } from "../../../lib/api/client";
import { formatXOF } from "../../../lib/utils/format-xof";
import { Order } from "../../../types/order";

export default function AdminOrdersPage() {
  const [orders, setOrders] = React.useState<Order[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    adminApi
      .listOrders()
      .then((res) => setOrders(res.items || []))
      .catch(() => setOrders([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <h1 className="text-2xl font-black text-[#1C1814]">
        Gestion des Commandes ({orders.length})
      </h1>
      <div className="bg-white rounded-3xl p-6 border border-[#E8DEC9] shadow-sm">
        {loading ? (
          <p className="text-xs text-[#5C5343]">Chargement des commandes...</p>
        ) : orders.length === 0 ? (
          <p className="text-xs text-[#5C5343]">Aucune commande enregistrée.</p>
        ) : (
          <div className="space-y-3">
            {orders.map((o) => (
              <Link
                key={o.id}
                href={`/suivi/${o.trackingNumber}`}
                className="block p-4 rounded-2xl bg-[#FBF5E8] hover:border-[#FA7410] border border-[#E8DEC9] transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-black text-[#DE5E06]">{o.trackingNumber}</span>
                    <Badge variant={o.status === "DELIVERED" ? "success" : "warning"}>
                      {o.status}
                    </Badge>
                  </div>
                  <span className="font-extrabold text-[#1C1814]">
                    {formatXOF(o.pricing.priceXOF)}
                  </span>
                </div>
                <p className="text-xs font-bold text-[#1C1814] mt-1">
                  {o.packageDetails.title}
                </p>
                <p className="text-[11px] text-[#5C5343] mt-0.5">
                  {o.pickup.commune} ➔ {o.dropoff.commune} • Livreur :{" "}
                  {o.rider?.name || "En attente"} • Code : <strong>{o.deliveryCode}</strong>
                </p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
