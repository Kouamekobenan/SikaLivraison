"use client";

import * as React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { MOCK_ORDERS } from "../../../../data/mock-orders";
import { Button } from "../../../../components/ui/button";
import { formatXOF } from "../../../../lib/utils/format-xof";
import { ArrowLeft, CheckCircle2, XCircle } from "lucide-react";

export default function AdminOrderDetailPage() {
  const params = useParams();
  const order = MOCK_ORDERS[0];

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Link href="/admin/commandes" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5C5343]">
        <ArrowLeft className="w-4 h-4" />
        <span>Retour aux commandes</span>
      </Link>

      <div className="bg-white rounded-3xl p-6 border border-[#E8DEC9] shadow-sm space-y-4">
        <div className="flex items-center justify-between pb-4 border-b border-[#E8DEC9]">
          <div>
            <span className="text-xs font-bold text-[#DE5E06] uppercase">{order.trackingNumber}</span>
            <h1 className="text-2xl font-black text-[#1C1814]">{order.packageDetails.title}</h1>
          </div>
          <span className="text-xl font-black text-[#1C1814]">{formatXOF(order.pricing.priceXOF)}</span>
        </div>

        <div className="grid grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-[#FBF5E8]">
            <strong className="block text-[#DE5E06] mb-1">Enlèvement (A)</strong>
            <p>{order.pickup.commune} — {order.pickup.address}</p>
            <p className="text-[#7D725E] mt-1">{order.pickup.contactName} ({order.pickup.contactPhone})</p>
          </div>
          <div className="p-4 rounded-xl bg-[#FBF5E8]">
            <strong className="block text-[#2E8B57] mb-1">Destinataire (B)</strong>
            <p>{order.dropoff.commune} — {order.dropoff.address}</p>
            <p className="text-[#7D725E] mt-1">{order.dropoff.contactName} ({order.dropoff.contactPhone})</p>
          </div>
        </div>

        <div className="pt-4 flex gap-3">
          <Button size="sm" className="bg-[#2E8B57] hover:bg-[#257347]">Réassigner livreur</Button>
          <Button size="sm" variant="danger">Annuler la commande</Button>
        </div>
      </div>
    </div>
  );
}

