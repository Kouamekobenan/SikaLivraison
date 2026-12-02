"use client";

import * as React from "react";
import { toast } from "sonner";
import { Badge } from "../../../components/ui/badge";
import { Button } from "../../../components/ui/button";
import { adminApi } from "../../../lib/api/client";
import { CheckCircle2 } from "lucide-react";

export default function AdminLitigesPage() {
  const [disputes, setDisputes] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);

  const loadDisputes = React.useCallback(async () => {
    setLoading(true);
    try {
      const list = await adminApi.listDisputes();
      setDisputes(list || []);
    } catch {
      setDisputes([]);
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    loadDisputes();
  }, [loadDisputes]);

  const handleResolve = async (id: string) => {
    const resolution = window.prompt(
      "Décision / résolution apportée au litige :",
      "Incident vérifié et traité avec le client et le livreur."
    );
    if (!resolution) return;
    try {
      await adminApi.resolveDispute(id, { status: "RESOLVED", resolution });
      toast.success("Litige marqué comme résolu !");
      loadDisputes();
    } catch (err: any) {
      toast.error(err?.message || "Impossible de résoudre le litige.");
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-5">
      <div>
        <h1 className="text-xl sm:text-2xl font-black text-[#121115]">
          Litiges & Réclamations ({disputes.length})
        </h1>
        <p className="text-xs text-[#7A7468] mt-0.5">
          Traitement des incidents signalés sur les livraisons.
        </p>
      </div>

      {loading ? (
        <div className="bg-white rounded-2xl p-8 border border-[#E8DEC9] text-center text-xs text-[#7A7468]">
          Chargement des litiges...
        </div>
      ) : disputes.length === 0 ? (
        <div className="bg-white rounded-2xl p-8 border border-[#E8DEC9] text-center space-y-2">
          <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
          <h2 className="text-base font-bold text-[#121115]">Aucun litige actif</h2>
          <p className="text-xs text-[#7A7468]">
            Toutes les réclamations et incidents ont été traités.
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-[#E8DEC9] divide-y divide-[#E8DEC9]/70 overflow-hidden">
          {disputes.map((d) => (
            <div
              key={d.id}
              className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-black text-xs text-[#E52E2D]">
                    {d.order?.trackingNumber}
                  </span>
                  <Badge variant={d.status === "RESOLVED" ? "success" : "warning"}>
                    {d.status}
                  </Badge>
                  <span className="text-xs text-[#7A7468]">{d.reason}</span>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-[#121115]">
                  {d.description}
                </p>
                {d.resolution && (
                  <p className="text-xs text-emerald-700 font-medium">
                    Résolution : {d.resolution}
                  </p>
                )}
              </div>
              {d.status !== "RESOLVED" && (
                <Button
                  size="sm"
                  onClick={() => handleResolve(d.id)}
                  className="h-9 text-xs shrink-0"
                >
                  Résoudre
                </Button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
