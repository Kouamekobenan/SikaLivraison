"use client";

import * as React from "react";
import Link from "next/link";
import { Badge } from "../../../components/ui/badge";
import { ORDER_STATUS_CONFIG, OrderStatus } from "../../../config/order-status";
import { adminApi } from "../../../lib/api/client";
import { formatXOF } from "../../../lib/utils/format-xof";
import { Order } from "../../../types/order";
import { Search, ChevronRight, RefreshCw } from "lucide-react";

type FilterKey = "ALL" | "PENDING" | "ACTIVE" | "DELIVERED" | "CANCELLED";

const FILTER_TABS: { key: FilterKey; label: string }[] = [
  { key: "ALL", label: "Toutes" },
  { key: "PENDING", label: "En attente" },
  { key: "ACTIVE", label: "En cours" },
  { key: "DELIVERED", label: "Livrées" },
  { key: "CANCELLED", label: "Annulées" },
];

export default function AdminOrdersPage() {
  const [orders, setOrders] = React.useState<Order[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [filter, setFilter] = React.useState<FilterKey>("ALL");
  const [query, setQuery] = React.useState("");

  const loadOrders = React.useCallback(async () => {
    setLoading(true);
    try {
      const res = await adminApi.listOrders();
      setOrders(res.items || []);
    } catch {
      setOrders([]);
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    loadOrders();
  }, [loadOrders]);

  const filteredOrders = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return orders.filter((o) => {
      if (filter === "PENDING" && o.status !== "PENDING") return false;
      if (
        filter === "ACTIVE" &&
        !["ASSIGNED", "PICKUP_IN_PROGRESS", "PICKED_UP", "DELIVERY_IN_PROGRESS"].includes(
          o.status
        )
      ) {
        return false;
      }
      if (filter === "DELIVERED" && o.status !== "DELIVERED") return false;
      if (filter === "CANCELLED" && o.status !== "CANCELLED") return false;

      if (!q) return true;
      return (
        o.trackingNumber.toLowerCase().includes(q) ||
        o.customerName.toLowerCase().includes(q) ||
        o.customerPhone.toLowerCase().includes(q) ||
        o.pickup.commune.toLowerCase().includes(q) ||
        o.dropoff.commune.toLowerCase().includes(q) ||
        (o.rider?.name || "").toLowerCase().includes(q)
      );
    });
  }, [orders, filter, query]);

  return (
    <div className="max-w-6xl mx-auto space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-[#121115]">
            Commandes ({filteredOrders.length})
          </h1>
          <p className="text-xs text-[#7A7468] mt-0.5">
            Suivi, dispatch manuel des livreurs et contrôle des codes secrets.
          </p>
        </div>

        <button
          type="button"
          onClick={loadOrders}
          className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl bg-white border border-[#E8DEC9] text-xs font-bold text-[#4A463D] hover:text-[#121115] cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Actualiser</span>
        </button>
      </div>

      {/* Barre de recherche + Filtres */}
      <div className="bg-white rounded-2xl p-3.5 sm:p-4 border border-[#E8DEC9] flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#7A7468] absolute left-3.5 top-3 pointer-events-none" />
          <input
            type="text"
            placeholder="Rechercher SIKA-..., client, téléphone, quartier..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full h-10 pl-10 pr-3.5 rounded-xl bg-[#FAF7F2] border border-[#E8DEC9] text-xs font-semibold text-[#121115] focus:bg-white focus:outline-none focus:border-[#E52E2D]"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 md:pb-0">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setFilter(tab.key)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                filter === tab.key
                  ? "bg-[#E52E2D] text-white"
                  : "bg-[#FAF7F2] text-[#4A463D] hover:text-[#121115]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Liste / Table */}
      <div className="bg-white rounded-2xl border border-[#E8DEC9] overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-xs text-[#7A7468]">
            Chargement des commandes...
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="p-8 text-center text-xs text-[#7A7468]">
            Aucune commande ne correspond à votre filtre.
          </div>
        ) : (
          <>
            {/* Mobile Cards */}
            <div className="divide-y divide-[#E8DEC9]/70 md:hidden">
              {filteredOrders.map((o) => {
                const statusMeta =
                  ORDER_STATUS_CONFIG[o.status as OrderStatus] ||
                  ORDER_STATUS_CONFIG.PENDING;
                return (
                  <Link
                    key={o.id}
                    href={`/admin/commandes/${o.id}`}
                    className="block p-4 hover:bg-[#FAF7F2] transition-colors space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="font-black text-xs text-[#E52E2D]">
                          {o.trackingNumber}
                        </span>
                        <Badge
                          variant={
                            o.status === "DELIVERED"
                              ? "success"
                              : o.status === "CANCELLED"
                              ? "danger"
                              : "warning"
                          }
                        >
                          {statusMeta.label}
                        </Badge>
                      </div>
                      <span className="font-black text-sm text-[#121115] tabular-nums">
                        {formatXOF(o.pricing.priceXOF)}
                      </span>
                    </div>

                    <div>
                      <p className="text-xs font-extrabold text-[#121115]">
                        {o.packageDetails.title}
                      </p>
                      <p className="text-xs text-[#4A463D] mt-0.5">
                        {o.pickup.commune} → {o.dropoff.commune}
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-[#7A7468] pt-1">
                      <span>
                        Livreur :{" "}
                        <strong className="text-[#121115]">
                          {o.rider?.name || "En attente"}
                        </strong>
                        {o.deliveryCode ? ` • Code ${o.deliveryCode}` : ""}
                      </span>
                      <ChevronRight className="w-4 h-4 shrink-0" />
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#FAF7F2] border-b border-[#E8DEC9] text-[11px] uppercase tracking-wider text-[#7A7468]">
                  <tr>
                    <th className="py-3 px-5 font-bold">Référence</th>
                    <th className="py-3 px-4 font-bold">Article & Client</th>
                    <th className="py-3 px-4 font-bold">Trajet</th>
                    <th className="py-3 px-4 font-bold">Livreur</th>
                    <th className="py-3 px-4 font-bold">Code</th>
                    <th className="py-3 px-4 font-bold text-right">Montant</th>
                    <th className="py-3 px-4 font-bold">Statut</th>
                    <th className="py-3 px-5 font-bold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8DEC9]/60">
                  {filteredOrders.map((o) => {
                    const statusMeta =
                      ORDER_STATUS_CONFIG[o.status as OrderStatus] ||
                      ORDER_STATUS_CONFIG.PENDING;
                    return (
                      <tr
                        key={o.id}
                        className="hover:bg-[#FAF7F2]/80 transition-colors"
                      >
                        <td className="py-3.5 px-5 font-black text-[#E52E2D] whitespace-nowrap">
                          {o.trackingNumber}
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="font-bold text-[#121115] block">
                            {o.packageDetails.title}
                          </span>
                          <span className="text-[11px] text-[#7A7468]">
                            {o.customerName} • {o.customerPhone}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-[#4A463D]">
                          <span className="font-semibold text-[#121115]">
                            {o.pickup.commune}
                          </span>{" "}
                          → {o.dropoff.commune}
                        </td>
                        <td className="py-3.5 px-4 font-semibold text-[#121115]">
                          {o.rider?.name || (
                            <span className="text-[#7A7468] font-normal">
                              En attente
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 px-4 font-mono font-bold text-[#121115]">
                          {o.deliveryCode || "—"}
                        </td>
                        <td className="py-3.5 px-4 font-black text-[#121115] text-right tabular-nums whitespace-nowrap">
                          {formatXOF(o.pricing.priceXOF)}
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap">
                          <Badge
                            variant={
                              o.status === "DELIVERED"
                                ? "success"
                                : o.status === "CANCELLED"
                                ? "danger"
                                : "warning"
                            }
                          >
                            {statusMeta.label}
                          </Badge>
                        </td>
                        <td className="py-3.5 px-5 text-right whitespace-nowrap">
                          <Link
                            href={`/admin/commandes/${o.id}`}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#FAF7F2] border border-[#E8DEC9] text-xs font-bold text-[#121115] hover:border-[#E52E2D] hover:text-[#E52E2D] transition-colors"
                          >
                            <span>Gérer</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
