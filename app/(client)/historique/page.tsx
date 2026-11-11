"use client";

import * as React from "react";
import Link from "next/link";
import { MOCK_ORDERS } from "../../../data/mock-orders";
import { ORDER_STATUS_CONFIG } from "../../../config/order-status";
import { Badge } from "../../../components/ui/badge";
import { formatXOF } from "../../../lib/utils/format-xof";
import { ChevronRight, Package, Clock, Filter } from "lucide-react";

export default function HistoriquePage() {
  const [filter, setFilter] = React.useState<"ALL" | "ACTIVE" | "DONE">("ALL");

  const filteredOrders = MOCK_ORDERS.filter((order) => {
    if (filter === "ACTIVE") return order.status !== "DELIVERED" && order.status !== "CANCELLED";
    if (filter === "DONE") return order.status === "DELIVERED";
    return true;
  });

  return (
    <div className="container max-w-3xl mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1C1814]">
            Historique des courses
          </h1>
          <p className="text-sm text-[#5C5343] mt-0.5">
            Retrouvez tous vos envois et réceptions à Abidjan.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="inline-flex p-1 bg-white border border-[#E8DEC9] rounded-xl text-xs font-bold text-[#5C5343]">
          <button
            onClick={() => setFilter("ALL")}
            className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
              filter === "ALL" ? "bg-[#FA7410] text-[#1C1814]" : "hover:text-[#1C1814]"
            }`}
          >
            Toutes
          </button>
          <button
            onClick={() => setFilter("ACTIVE")}
            className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
              filter === "ACTIVE" ? "bg-[#FA7410] text-[#1C1814]" : "hover:text-[#1C1814]"
            }`}
          >
            En cours
          </button>
          <button
            onClick={() => setFilter("DONE")}
            className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
              filter === "DONE" ? "bg-[#FA7410] text-[#1C1814]" : "hover:text-[#1C1814]"
            }`}
          >
            Livrées
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {filteredOrders.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 border border-[#E8DEC9] text-center text-xs text-[#5C5343]">
            Aucune course trouvée dans cette catégorie.
          </div>
        ) : (
          filteredOrders.map((order) => {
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
                    {statusMeta.label}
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
          })
        )}
      </div>
    </div>
  );
}

