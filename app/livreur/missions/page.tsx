"use client";

import * as React from "react";
import Link from "next/link";
import { MOCK_ORDERS } from "../../../data/mock-orders";
import { Badge } from "../../../components/ui/badge";
import { formatXOF } from "../../../lib/utils/format-xof";
import { ArrowRight, Bike } from "lucide-react";

export default function RiderMissionsPage() {
  return (
    <div className="container max-w-3xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-black text-[#1C1814] mb-2">
        Toutes les missions
      </h1>
      <p className="text-xs text-[#5C5343] mb-6">
        Consultez les missions disponibles et les missions en cours.
      </p>

      <div className="space-y-4">
        {MOCK_ORDERS.map((mission) => (
          <Link
            key={mission.id}
            href={`/livreur/missions/${mission.id}`}
            className="block bg-white rounded-2xl p-5 border border-[#E8DEC9] hover:border-[#FA7410] transition-all shadow-sm"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-extrabold text-sm text-[#DE5E06]">
                {mission.trackingNumber}
              </span>
              <span className="font-black text-[#1C1814]">
                {formatXOF(mission.pricing.priceXOF)}
              </span>
            </div>
            <p className="text-xs font-bold text-[#1C1814] mb-2">
              {mission.packageDetails.title}
            </p>
            <div className="text-xs text-[#5C5343] space-y-1">
              <div>A : {mission.pickup.commune} ({mission.pickup.address})</div>
              <div>B : {mission.dropoff.commune} ({mission.dropoff.address})</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

