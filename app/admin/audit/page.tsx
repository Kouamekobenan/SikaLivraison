"use client";

import * as React from "react";
import { Shield } from "lucide-react";

export default function AdminAuditPage() {
  const logs = [
    { id: 1, action: "ORDER_CREATED", details: "Commande FLV-8241 créée", user: "Kouamé Jean", date: "Il y a 35 min" },
    { id: 2, action: "RIDER_ASSIGNED", details: "Ibrahim Koné affecté à FLV-8241", user: "Système auto", date: "Il y a 30 min" },
    { id: 3, action: "PICKUP_VALIDATED", details: "Colis récupéré au point A", user: "Ibrahim Koné", date: "Il y a 12 min" },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h1 className="text-2xl font-black text-[#1C1814]">
        Journal d&apos;Audit & Sécurité
      </h1>
      <div className="bg-white rounded-3xl p-6 border border-[#E8DEC9] space-y-3">
        {logs.map((l) => (
          <div key={l.id} className="p-3 rounded-xl bg-[#FBF5E8] text-xs flex items-center justify-between">
            <div>
              <span className="font-extrabold text-[#DE5E06] block">{l.action}</span>
              <span className="text-[#1C1814]">{l.details}</span>
            </div>
            <div className="text-right text-[#7D725E]">
              <div>{l.user}</div>
              <div className="text-[10px]">{l.date}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

