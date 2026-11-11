"use client";

import * as React from "react";
import { Badge } from "../../../components/ui/badge";

export default function AdminUtilisateursPage() {
  const users = [
    { id: 1, name: "Kouamé Jean", phone: "+225 07 48 92 10 11", role: "CLIENT", orders: 14 },
    { id: 2, name: "Fatou Traoré", phone: "+225 01 23 45 67 89", role: "CLIENT", orders: 6 },
    { id: 3, name: "Ibrahim Koné", phone: "+225 07 01 02 03 04", role: "RIDER", orders: 342 },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h1 className="text-2xl font-black text-[#1C1814]">
        Utilisateurs inscrits
      </h1>
      <div className="bg-white rounded-3xl p-6 border border-[#E8DEC9] space-y-3">
        {users.map((u) => (
          <div key={u.id} className="flex items-center justify-between p-3.5 rounded-2xl bg-[#FBF5E8] text-xs">
            <div>
              <span className="font-extrabold text-sm block text-[#1C1814]">{u.name}</span>
              <span className="text-[#5C5343]">{u.phone} • {u.orders} courses</span>
            </div>
            <Badge variant={u.role === "RIDER" ? "warning" : "info"}>
              {u.role}
            </Badge>
          </div>
        ))}
      </div>
    </div>
  );
}

