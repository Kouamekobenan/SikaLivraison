"use client";

import * as React from "react";
import { ridersApi } from "../../../lib/api/client";
import { formatXOF } from "../../../lib/utils/format-xof";
import { Order } from "../../../types/order";
import { CheckCircle2 } from "lucide-react";

export default function RiderHistoriquePage() {
  const [completed, setCompleted] = React.useState<Order[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    ridersApi
      .listHistory()
      .then((res) => setCompleted(res.items || []))
      .catch(() => setCompleted([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container max-w-2xl mx-auto px-4 py-5 sm:py-8 space-y-5">
      <div>
        <h1 className="text-xl sm:text-2xl font-black text-[#121115]">
          Historique des courses
        </h1>
        <p className="text-xs text-[#7A7468]">
          Toutes vos livraisons effectuées avec Sika Livraison.
        </p>
      </div>

      {loading ? (
        <div className="bg-white rounded-2xl p-8 border border-[#E8DEC9] text-center text-xs text-[#7A7468]">
          Chargement de l&apos;historique...
        </div>
      ) : completed.length === 0 ? (
        <div className="bg-white rounded-2xl p-8 border border-[#E8DEC9] text-center text-xs text-[#7A7468]">
          Aucune course terminée pour le moment.
        </div>
      ) : (
        <div className="space-y-2.5">
          {completed.map((o) => (
            <div
              key={o.id}
              className="bg-white rounded-2xl p-4 border border-[#E8DEC9] flex items-center justify-between gap-3"
            >
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black text-[#E52E2D]">
                    {o.trackingNumber}
                  </span>
                  <span className="text-[11px] text-emerald-700 font-bold inline-flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Livrée
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-bold text-[#121115]">
                  {o.packageDetails.title}
                </p>
                <p className="text-xs text-[#7A7468]">
                  {o.pickup.commune} → {o.dropoff.commune}
                </p>
              </div>
              <span className="text-sm sm:text-base font-black text-[#121115] shrink-0">
                {formatXOF(o.pricing.priceXOF)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
