"use client";

import * as React from "react";
import Link from "next/link";
import { MOCK_ORDERS } from "../../../data/mock-orders";
import { formatXOF } from "../../../lib/utils/format-xof";
import { Badge } from "../../../components/ui/badge";

export default function AdminOrdersPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <h1 className="text-2xl font-black text-[#1C1814]">
        Gestion des Commandes
      </h1>
      <div className="bg-white rounded-3xl p-6 border border-[#E8DEC9] shadow-sm">
        <div className="space-y-3">
          {MOCK_ORDERS.map((o) => (
            <Link
              key={o.id}
              href={`/admin/commandes/${o.id}`}
              className="block p-4 rounded-2xl bg-[#FBF5E8] hover:border-[#FA7410] border border-[#E8DEC9] transition-all"
            >
              <div className="flex items-center justify-between">
                <span className="font-black text-[#DE5E06]">{o.trackingNumber}</span>
                <span className="font-extrabold text-[#1C1814]">{formatXOF(o.pricing.priceXOF)}</span>
              </div>
              <p className="text-xs font-bold text-[#1C1814] mt-1">{o.packageDetails.title}</p>
              <p className="text-[11px] text-[#5C5343] mt-0.5">
                {o.pickup.commune} ➔ {o.dropoff.commune} • Livreur : {o.rider?.name || "En attente"}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

