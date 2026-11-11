"use client";

import * as React from "react";
import Link from "next/link";
import { MOCK_RIDERS } from "../../../data/mock-riders";
import { Badge } from "../../../components/ui/badge";

export default function AdminRidersPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <h1 className="text-2xl font-black text-[#1C1814]">
        Gestion de la flotte de livreurs
      </h1>

      <div className="bg-white rounded-3xl p-6 border border-[#E8DEC9] shadow-sm">
        <div className="space-y-3">
          {MOCK_RIDERS.map((r) => (
            <Link
              key={r.id}
              href={`/admin/livreurs/${r.id}`}
              className="flex items-center justify-between p-4 rounded-2xl bg-[#FBF5E8] hover:border-[#FA7410] border border-[#E8DEC9] transition-all"
            >
              <div>
                <span className="font-extrabold text-sm text-[#1C1814] block">{r.name}</span>
                <span className="text-xs text-[#5C5343]">{r.phone} • Moto {r.plateNumber}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold text-[#7D725E]">{r.completedDeliveries} courses</span>
                <Badge variant={r.isOnline ? "success" : "neutral"}>
                  {r.isOnline ? "En ligne" : "Déconnecté"}
                </Badge>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

