"use client";

import * as React from "react";
import Link from "next/link";
import { MOCK_ORDERS } from "../../data/mock-orders";
import { MOCK_RIDERS } from "../../data/mock-riders";
import { formatXOF } from "../../lib/utils/format-xof";
import { Badge } from "../../components/ui/badge";
import {
  Package,
  Bike,
  DollarSign,
  AlertTriangle,
  ArrowRight,
  TrendingUp,
} from "lucide-react";

export default function AdminDashboardPage() {
  const activeOrders = MOCK_ORDERS.filter((o) => o.status !== "DELIVERED");
  const onlineRiders = MOCK_RIDERS.filter((r) => r.isOnline);

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-[#1C1814]">
          Supervision FindLiv
        </h1>
        <p className="text-xs text-[#5C5343] mt-0.5">
          Activité en direct sur l&apos;agglomération d&apos;Abidjan.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-[#E8DEC9] shadow-sm">
          <span className="text-xs font-bold text-[#7D725E] block">Commandes en cours</span>
          <span className="text-2xl font-black text-[#1C1814] block mt-1">{activeOrders.length}</span>
          <span className="text-[10px] text-[#2E8B57] font-semibold flex items-center gap-1 mt-1">
            <TrendingUp className="w-3 h-3" /> +12 % vs hier
          </span>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-[#E8DEC9] shadow-sm">
          <span className="text-xs font-bold text-[#7D725E] block">Livreurs en ligne</span>
          <span className="text-2xl font-black text-[#DE5E06] block mt-1">{onlineRiders.length}</span>
          <span className="text-[10px] text-[#5C5343] mt-1 block">Sur 3 inscrits</span>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-[#E8DEC9] shadow-sm">
          <span className="text-xs font-bold text-[#7D725E] block">Volume d&apos;affaires</span>
          <span className="text-2xl font-black text-[#1C1814] block mt-1">{formatXOF(425000)}</span>
          <span className="text-[10px] text-[#2E8B57] mt-1 block">Aujourd&apos;hui</span>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-[#E8DEC9] shadow-sm">
          <span className="text-xs font-bold text-[#7D725E] block">Litiges ouverts</span>
          <span className="text-2xl font-black text-[#2E8B57] block mt-1">0</span>
          <span className="text-[10px] text-[#2E8B57] mt-1 block">R.A.S.</span>
        </div>
      </div>

      {/* Recent Orders Table */}
      <div className="bg-white rounded-3xl p-6 border border-[#E8DEC9] shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-extrabold text-base text-[#1C1814]">
            Dernières commandes enregistrées
          </h2>
          <Link href="/admin/commandes" className="text-xs font-bold text-[#DE5E06] hover:underline flex items-center gap-1">
            Voir tout <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#E8DEC9] text-[#7D725E]">
                <th className="pb-3 font-bold">RÉF</th>
                <th className="pb-3 font-bold">DEMANDEUR</th>
                <th className="pb-3 font-bold">ENLÈVEMENT (A)</th>
                <th className="pb-3 font-bold">DESTINATAIRE (B)</th>
                <th className="pb-3 font-bold">LIVREUR</th>
                <th className="pb-3 font-bold">MONTANT</th>
                <th className="pb-3 font-bold">STATUT</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8DEC9]/50">
              {MOCK_ORDERS.map((o) => (
                <tr key={o.id} className="hover:bg-[#FBF5E8]">
                  <td className="py-3 font-black text-[#DE5E06]">{o.trackingNumber}</td>
                  <td className="py-3 font-bold text-[#1C1814]">{o.customerName}</td>
                  <td className="py-3 text-[#5C5343]">{o.pickup.commune}</td>
                  <td className="py-3 text-[#5C5343]">{o.dropoff.commune}</td>
                  <td className="py-3 font-semibold text-[#1C1814]">{o.rider?.name || "Non assigné"}</td>
                  <td className="py-3 font-black text-[#1C1814]">{formatXOF(o.pricing.priceXOF)}</td>
                  <td className="py-3">
                    <Badge variant={o.status === "DELIVERED" ? "success" : "warning"}>
                      {o.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

