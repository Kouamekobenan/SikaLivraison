"use client";

import * as React from "react";
import { toast } from "sonner";
import { Badge } from "../../../components/ui/badge";
import { Button } from "../../../components/ui/button";
import { adminApi } from "../../../lib/api/client";

export default function AdminUtilisateursPage() {
  const [users, setUsers] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [updatingId, setUpdatingId] = React.useState<string | null>(null);

  const loadUsers = React.useCallback(async () => {
    setLoading(true);
    try {
      const res = await adminApi.listUsers();
      const list = Array.isArray(res) ? res : res?.items || [];
      setUsers(list);
    } catch {
      setUsers([]);
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const handleToggleActive = async (u: any) => {
    setUpdatingId(u.id);
    try {
      await adminApi.toggleUserActive(u.id, !u.isActive);
      toast.success(
        u.isActive ? `Compte de ${u.name} suspendu.` : `Compte de ${u.name} réactivé.`
      );
      await loadUsers();
    } catch (err: any) {
      toast.error(err?.message || "Impossible de modifier le statut du compte.");
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-5">
      <div>
        <h1 className="text-xl sm:text-2xl font-black text-[#121115]">
          Utilisateurs inscrits ({users.length})
        </h1>
        <p className="text-xs text-[#7A7468] mt-0.5">
          Clients, livreurs et administrateurs enregistrés dans la base PostgreSQL.
        </p>
      </div>

      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E8DEC9] space-y-3">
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
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8DEC9] text-xs"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-extrabold text-sm text-[#1C1814]">
                      {u.name || "Utilisateur Sika"}
                    </span>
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
                    {u.isActive === false && <Badge variant="danger">Suspendu</Badge>}
                  </div>
                  <span className="text-[#5C5343] block mt-0.5">
                    {u.phone || u.email}
                    {ordersCount > 0 ? ` • ${ordersCount} course(s)` : ""}
                  </span>
                </div>

                {u.role !== "ADMIN" && (
                  <Button
                    size="sm"
                    variant={u.isActive === false ? "primary" : "outline"}
                    disabled={updatingId === u.id}
                    onClick={() => handleToggleActive(u)}
                    className="h-9 text-xs shrink-0"
                  >
                    {updatingId === u.id
                      ? "..."
                      : u.isActive === false
                      ? "Réactiver"
                      : "Suspendre"}
                  </Button>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
