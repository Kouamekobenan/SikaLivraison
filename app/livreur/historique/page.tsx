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
    <div className="container max-w-2xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-black text-[#1C1814] mb-2">
        Historique de mes prestations
      </h1>
      <p className="text-xs text-[#5C5343] mb-6">
        Courses effectuées et rémunérées sur votre compte Pro.
      </p>

      {loading ? (
        <div className="bg-white rounded-2xl p-6 border border-[#E8DEC9] text-center text-xs text-[#5C5343]">
          Chargement...
        </div>
      ) : completed.length === 0 ? (
        <div className="bg-white rounded-2xl p-6 border border-[#E8DEC9] text-center text-xs text-[#5C5343]">
          Aucune prestation terminée pour le moment.
        </div>
      ) : (
        <div className="space-y-3">
          {completed.map((o) => (
            <div
              key={o.id}
              className="bg-white rounded-2xl p-4 border border-[#E8DEC9] shadow-sm flex items-center justify-between"
            >
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-black text-[#DE5E06]">
                    {o.trackingNumber}
                  </span>
                  <span className="text-[10px] text-[#2E8B57] font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> {o.status}
                  </span>
                </div>
                <p className="text-xs font-bold text-[#1C1814]">
                  {o.packageDetails.title}
                </p>
                <p className="text-[11px] text-[#7D725E]">
                  {o.pickup.commune} ➔ {o.dropoff.commune}
                </p>
              </div>
              <span className="text-sm font-black text-[#1C1814]">
                {formatXOF(o.pricing.priceXOF)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
