"use client";

import * as React from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Badge } from "../../../components/ui/badge";
import { Button } from "../../../components/ui/button";
import { adminApi } from "../../../lib/api/client";
import { formatXOF } from "../../../lib/utils/format-xof";

export default function AdminRidersPage() {
  const [riders, setRiders] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);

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

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <h1 className="text-2xl font-black text-[#1C1814]">
        Flotte de Livreurs Pro & Validation KYC ({riders.length})
      </h1>

      <div className="bg-white rounded-3xl p-6 border border-[#E8DEC9] shadow-sm">
        {loading ? (
          <p className="text-xs text-[#5C5343]">Chargement de la flotte...</p>
        ) : riders.length === 0 ? (
          <p className="text-xs text-[#5C5343]">Aucun livreur inscrit.</p>
        ) : (
          <div className="space-y-3">
            {riders.map((r) => (
              <div
                key={r.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-[#FBF5E8] border border-[#E8DEC9]"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/admin/livreurs/${r.id}`}
                      className="font-extrabold text-sm text-[#1C1814] hover:text-[#E52E2D] hover:underline"
                    >
                      {r.user?.name}
                    </Link>
                    <Badge
                      variant={
                        r.verificationStatus === "VERIFIED" ? "success" : "warning"
                      }
                    >
                      {r.verificationStatus}
                    </Badge>
                    <Badge variant={r.isOnline ? "success" : "neutral"}>
                      {r.isOnline ? "En ligne" : "Hors ligne"}
                    </Badge>
                  </div>
                  <p className="text-xs text-[#5C5343] mt-1">
                    {r.user?.phone} • {r.vehicleType} {r.plateNumber || "Sans plaque"} •{" "}
                    {r.completedDeliveries} courses • Cash détenu :{" "}
                    <strong>{formatXOF(r.cashOnHandXOF || 0)}</strong>
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {r.verificationStatus !== "VERIFIED" ? (
                    <Button
                      size="sm"
                      onClick={() => handleVerify(r.id, "VERIFIED")}
                    >
                      Valider KYC
                    </Button>
                  ) : (
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleVerify(r.id, "SUSPENDED")}
                    >
                      Suspendre
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
