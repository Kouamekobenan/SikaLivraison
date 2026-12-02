"use client";

import * as React from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Badge } from "../../../components/ui/badge";
import { Button } from "../../../components/ui/button";
import { adminApi } from "../../../lib/api/client";
import { formatXOF } from "../../../lib/utils/format-xof";
import { Search, ChevronRight } from "lucide-react";

type RiderFilter = "ALL" | "ONLINE" | "PENDING" | "VERIFIED";

export default function AdminRidersPage() {
  const [riders, setRiders] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [filter, setFilter] = React.useState<RiderFilter>("ALL");
  const [query, setQuery] = React.useState("");

  const loadRiders = React.useCallback(async () => {
    setLoading(true);
    try {
      const list = await adminApi.listRiders();
      setRiders(list || []);
    } catch {
      setRiders([]);
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    loadRiders();
  }, [loadRiders]);

  const handleVerify = async (
    riderId: string,
    status: "VERIFIED" | "SUSPENDED"
  ) => {
    try {
      await adminApi.verifyRider(riderId, { status });
      toast.success(`Statut du livreur mis à jour : ${status}`);
      loadRiders();
    } catch (err: any) {
      toast.error(err?.message || "Erreur lors de la mise à jour.");
    }
  };

  const filteredRiders = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return riders.filter((r) => {
      if (filter === "ONLINE" && !r.isOnline) return false;
      if (filter === "PENDING" && r.verificationStatus === "VERIFIED") return false;
      if (filter === "VERIFIED" && r.verificationStatus !== "VERIFIED") return false;
      if (!q) return true;
      return (
        (r.user?.name || "").toLowerCase().includes(q) ||
        (r.user?.phone || "").toLowerCase().includes(q) ||
        (r.plateNumber || "").toLowerCase().includes(q)
      );
    });
  }, [riders, filter, query]);

  return (
    <div className="max-w-6xl mx-auto space-y-5">
      <div>
        <h1 className="text-xl sm:text-2xl font-black text-[#121115]">
          Flotte & Validation KYC ({filteredRiders.length})
        </h1>
        <p className="text-xs text-[#7A7468] mt-0.5">
          Gérez les coursiers Sika, leurs pièces justificatives et le cash détenu.
        </p>
      </div>

      {/* Filtres & Recherche */}
      <div className="bg-white rounded-2xl p-3.5 sm:p-4 border border-[#E8DEC9] flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#7A7468] absolute left-3.5 top-3 pointer-events-none" />
          <input
            type="text"
            placeholder="Rechercher nom, téléphone ou plaque..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full h-10 pl-10 pr-3.5 rounded-xl bg-[#FAF7F2] border border-[#E8DEC9] text-xs font-semibold text-[#121115] focus:bg-white focus:outline-none focus:border-[#E52E2D]"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 md:pb-0">
          {(
            [
              { key: "ALL", label: "Tous" },
              { key: "ONLINE", label: "En ligne" },
              { key: "PENDING", label: "À valider" },
              { key: "VERIFIED", label: "Vérifiés" },
            ] as { key: RiderFilter; label: string }[]
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setFilter(tab.key)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                filter === tab.key
                  ? "bg-[#E52E2D] text-white"
                  : "bg-[#FAF7F2] text-[#4A463D] hover:text-[#121115]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Liste Mobile + Table Desktop */}
      <div className="bg-white rounded-2xl border border-[#E8DEC9] overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-xs text-[#7A7468]">
            Chargement de la flotte...
          </div>
        ) : filteredRiders.length === 0 ? (
          <div className="p-8 text-center text-xs text-[#7A7468]">
            Aucun livreur trouvé.
          </div>
        ) : (
          <>
            {/* Mobile Cards */}
            <div className="divide-y divide-[#E8DEC9]/70 md:hidden">
              {filteredRiders.map((r) => (
                <div key={r.id} className="p-4 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <Link
                        href={`/admin/livreurs/${r.id}`}
                        className="font-extrabold text-sm text-[#121115] hover:text-[#E52E2D]"
                      >
                        {r.user?.name || "Livreur"}
                      </Link>
                      <p className="text-xs text-[#7A7468]">
                        {r.user?.phone} • {r.vehicleType} {r.plateNumber || ""}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <Badge variant={r.isOnline ? "success" : "neutral"}>
                        {r.isOnline ? "En ligne" : "Hors ligne"}
                      </Badge>
                      <Badge
                        variant={
                          r.verificationStatus === "VERIFIED" ? "success" : "warning"
                        }
                      >
                        {r.verificationStatus}
                      </Badge>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs bg-[#FAF7F2] px-3 py-2 rounded-xl border border-[#E8DEC9]">
                    <span>{r.completedDeliveries || 0} courses</span>
                    <span>
                      Cash : <strong>{formatXOF(r.cashOnHandXOF || 0)}</strong>
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {r.verificationStatus !== "VERIFIED" ? (
                      <Button
                        size="sm"
                        onClick={() => handleVerify(r.id, "VERIFIED")}
                        className="flex-1 h-9 text-xs"
                      >
                        Valider KYC
                      </Button>
                    ) : (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleVerify(r.id, "SUSPENDED")}
                        className="flex-1 h-9 text-xs"
                      >
                        Suspendre
                      </Button>
                    )}
                    <Link href={`/admin/livreurs/${r.id}`}>
                      <Button size="sm" variant="ghost" className="h-9 text-xs">
                        Détails
                        <ChevronRight className="w-3.5 h-3.5" />
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#FAF7F2] border-b border-[#E8DEC9] text-[11px] uppercase tracking-wider text-[#7A7468]">
                  <tr>
                    <th className="py-3 px-5 font-bold">Livreur</th>
                    <th className="py-3 px-4 font-bold">Engin</th>
                    <th className="py-3 px-4 font-bold">Statut KYC</th>
                    <th className="py-3 px-4 font-bold">Disponibilité</th>
                    <th className="py-3 px-4 font-bold text-right">Courses</th>
                    <th className="py-3 px-4 font-bold text-right">Cash détenu</th>
                    <th className="py-3 px-5 font-bold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8DEC9]/60">
                  {filteredRiders.map((r) => (
                    <tr
                      key={r.id}
                      className="hover:bg-[#FAF7F2]/80 transition-colors"
                    >
                      <td className="py-3.5 px-5">
                        <Link
                          href={`/admin/livreurs/${r.id}`}
                          className="font-extrabold text-[#121115] hover:text-[#E52E2D] block"
                        >
                          {r.user?.name || "Livreur"}
                        </Link>
                        <span className="text-[11px] text-[#7A7468]">
                          {r.user?.phone}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-[#4A463D]">
                        {r.vehicleType}{" "}
                        <span className="font-semibold text-[#121115]">
                          {r.plateNumber || "Sans plaque"}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <Badge
                          variant={
                            r.verificationStatus === "VERIFIED" ? "success" : "warning"
                          }
                        >
                          {r.verificationStatus}
                        </Badge>
                      </td>
                      <td className="py-3.5 px-4">
                        <Badge variant={r.isOnline ? "success" : "neutral"}>
                          {r.isOnline ? "En ligne" : "Hors ligne"}
                        </Badge>
                      </td>
                      <td className="py-3.5 px-4 text-right font-bold tabular-nums">
                        {r.completedDeliveries || 0}
                      </td>
                      <td className="py-3.5 px-4 text-right font-black tabular-nums">
                        {formatXOF(r.cashOnHandXOF || 0)}
                      </td>
                      <td className="py-3.5 px-5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          {r.verificationStatus !== "VERIFIED" ? (
                            <Button
                              size="sm"
                              onClick={() => handleVerify(r.id, "VERIFIED")}
                              className="h-8 px-3 text-xs"
                            >
                              Valider KYC
                            </Button>
                          ) : (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleVerify(r.id, "SUSPENDED")}
                              className="h-8 px-3 text-xs"
                            >
                              Suspendre
                            </Button>
                          )}
                          <Link
                            href={`/admin/livreurs/${r.id}`}
                            className="inline-flex items-center gap-1 h-8 px-2.5 rounded-xl bg-[#FAF7F2] border border-[#E8DEC9] text-xs font-bold text-[#121115] hover:border-[#E52E2D] hover:text-[#E52E2D]"
                          >
                            <span>Détails</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
