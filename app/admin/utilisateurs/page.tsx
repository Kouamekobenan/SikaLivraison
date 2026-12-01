"use client";

import * as React from "react";
import { Badge } from "../../../components/ui/badge";
import { adminApi } from "../../../lib/api/client";

export default function AdminUtilisateursPage() {
  const [users, setUsers] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    adminApi
      .listUsers()
      .then((res) => {
        const list = Array.isArray(res) ? res : res?.items || [];
        setUsers(list);
      })
      .catch(() => setUsers([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-black text-[#1C1814]">
          Utilisateurs inscrits ({users.length})
        </h1>
        <p className="text-xs text-[#5C5343] mt-0.5">
          Clients, livreurs et administrateurs enregistrés dans la base PostgreSQL.
        </p>
      </div>

      <div className="bg-white rounded-3xl p-6 border border-[#E8DEC9] shadow-sm space-y-3">
        {loading ? (
          <p className="text-xs text-[#5C5343]">Chargement des utilisateurs...</p>
        ) : users.length === 0 ? (
          <p className="text-xs text-[#5C5343]">Aucun utilisateur trouvé.</p>
        ) : (
          users.map((u) => {
            const ordersCount =
              u.ordersCount ?? u._count?.orders ?? u._count?.customerOrders ?? 0;
            return (
              <div
                key={u.id}
                className="flex items-center justify-between p-3.5 rounded-2xl bg-[#FBF5E8] border border-[#E8DEC9] text-xs"
              >
                <div>
                  <span className="font-extrabold text-sm block text-[#1C1814]">
                    {u.name || "Utilisateur Sika"}
                  </span>
                  <span className="text-[#5C5343]">
                    {u.phone || u.email}
                    {ordersCount > 0 ? ` • ${ordersCount} course(s)` : ""}
                  </span>
                </div>
                <Badge
                  variant={
                    u.role === "ADMIN"
                      ? "danger"
                      : u.role === "RIDER"
                      ? "warning"
                      : "info"
                  }
                >
                  {u.role}
                </Badge>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
