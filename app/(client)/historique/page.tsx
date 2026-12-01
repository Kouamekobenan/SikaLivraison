"use client";

import * as React from "react";
import Link from "next/link";
import { ORDER_STATUS_CONFIG } from "../../../config/order-status";
import { Badge } from "../../../components/ui/badge";
import { Button } from "../../../components/ui/button";
import { useAuth } from "../../../context/auth-context";
import { ordersApi } from "../../../lib/api/client";
import { formatXOF } from "../../../lib/utils/format-xof";
import { Order } from "../../../types/order";
import { ChevronRight } from "lucide-react";

export default function HistoriquePage() {
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const [filter, setFilter] = React.useState<"ALL" | "ACTIVE" | "DONE">("ALL");
  const [orders, setOrders] = React.useState<Order[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    if (authLoading) return;
    if (!isAuthenticated) {
      setLoading(false);
      return;
    }

    setLoading(true);
    ordersApi
      .listMy(filter)
      .then((res) => setOrders(res.items || []))
      .catch(() => setOrders([]))
      .finally(() => setLoading(false));
  }, [authLoading, isAuthenticated, filter]);

  return (
    <div className="container max-w-3xl mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1C1814]">
            Historique des courses
          </h1>
          <p className="text-sm text-[#5C5343] mt-0.5">
            Retrouvez tous vos envois, suivis en cours et réceptions.
          </p>
        </div>

        <div className="inline-flex p-1 bg-white border border-[#E8DEC9] rounded-xl text-xs font-bold text-[#5C5343]">
          <button
            onClick={() => setFilter("ALL")}
            className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
              filter === "ALL" ? "bg-[#E52E2D] text-white shadow-sm" : "hover:text-[#1C1814]"
            }`}
          >
            Toutes
          </button>
          <button
            onClick={() => setFilter("ACTIVE")}
            className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
              filter === "ACTIVE" ? "bg-[#E52E2D] text-white shadow-sm" : "hover:text-[#1C1814]"
            }`}
          >
            En cours
          </button>
          <button
            onClick={() => setFilter("DONE")}
            className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
              filter === "DONE" ? "bg-[#E52E2D] text-white shadow-sm" : "hover:text-[#1C1814]"
            }`}
          >
            Livrées
          </button>
        </div>
      </div>

      {!authLoading && !isAuthenticated ? (
        <div className="bg-white rounded-3xl p-8 border border-[#E8DEC9] text-center space-y-4">
          <h2 className="text-base font-extrabold text-[#1C1814]">
            Connectez-vous pour retrouver tout votre historique
          </h2>
          <p className="text-xs text-[#5C5343]">
            Identifiez-vous en 10 secondes par code SMS pour consulter vos livraisons passées et actives.
          </p>
          <div className="flex justify-center gap-3">
            <Link href="/connexion">
              <Button>Se connecter par SMS</Button>
            </Link>
            <Link href="/commander">
              <Button variant="ghost">Commander maintenant</Button>
            </Link>
          </div>
        </div>
      ) : loading ? (
        <div className="bg-white rounded-2xl p-8 border border-[#E8DEC9] text-center text-xs text-[#5C5343]">
          Chargement de vos courses...
        </div>
      ) : orders.length === 0 ? (
        <div className="bg-white rounded-2xl p-8 border border-[#E8DEC9] text-center space-y-3">
          <p className="text-xs text-[#5C5343]">
            Aucune course enregistrée dans cette catégorie pour le moment.
          </p>
          <Link href="/commander">
            <Button size="sm">Passer une première livraison</Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => {
            const statusMeta = ORDER_STATUS_CONFIG[order.status];
            return (
              <Link
                key={order.id}
                href={`/suivi/${order.trackingNumber}`}
                className="block bg-white rounded-2xl p-5 border border-[#E8DEC9] hover:border-[#FA7410] transition-all shadow-sm group"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-sm text-[#1C1814]">
                      {order.trackingNumber}
                    </span>
                    <span className="text-xs text-[#7D725E]">
                      {new Date(order.createdAt).toLocaleDateString("fr-CI", {
                        day: "numeric",
                        month: "short",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                  <Badge variant={order.status === "DELIVERED" ? "success" : "warning"}>
                    {statusMeta?.label || order.status}
                  </Badge>
                </div>

                <p className="text-xs font-bold text-[#1C1814] mb-2">
                  {order.packageDetails.title}
                </p>

                <div className="flex items-center justify-between text-xs text-[#5C5343] pt-2 border-t border-[#E8DEC9]/50">
                  <span>
                    {order.pickup.commune} ➔ {order.dropoff.commune}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-[#DE5E06]">
                      {formatXOF(order.pricing.priceXOF)}
                    </span>
                    <ChevronRight className="w-4 h-4 text-[#7D725E] group-hover:text-[#DE5E06] transition-colors" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
