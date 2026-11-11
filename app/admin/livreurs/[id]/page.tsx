"use client";

import * as React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { MOCK_RIDERS } from "../../../../data/mock-riders";
import { Button } from "../../../../components/ui/button";
import { ArrowLeft, CheckCircle2, XCircle } from "lucide-react";

export default function AdminRiderDetailPage() {
  const params = useParams();
  const rider = MOCK_RIDERS[0];

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Link href="/admin/livreurs" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5C5343]">
        <ArrowLeft className="w-4 h-4" />
        <span>Retour aux livreurs</span>
      </Link>

      <div className="bg-white rounded-3xl p-6 border border-[#E8DEC9] shadow-sm space-y-4">
        <div className="flex items-center justify-between pb-4 border-b border-[#E8DEC9]">
          <div>
            <h1 className="text-2xl font-black text-[#1C1814]">{rider.name}</h1>
            <p className="text-xs text-[#5C5343]">{rider.phone} • Note ⭐ {rider.rating}</p>
          </div>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#E4F4EA] text-[#2E8B57]">
            Dossier validé
          </span>
        </div>

        <div className="space-y-2 text-xs">
          <p><strong>Engin :</strong> {rider.vehicleType} ({rider.plateNumber})</p>
          <p><strong>Total livraisons :</strong> {rider.completedDeliveries} missions achevées</p>
        </div>

        <div className="pt-4 flex gap-3">
          <Button size="sm" variant="outline">Suspendre temporairement</Button>
          <Button size="sm" variant="danger">Désactiver le compte</Button>
        </div>
      </div>
    </div>
  );
}

