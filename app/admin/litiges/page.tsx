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
      "Indiquez la décision / résolution apportée au litige :",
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
    <div className="max-w-4xl mx-auto space-y-6">
      <h1 className="text-2xl font-black text-[#1C1814]">
        Gestion des Litiges & Réclamations
      </h1>

      {loading ? (
        <div className="bg-white rounded-3xl p-8 border border-[#E8DEC9] text-center text-xs text-[#5C5343]">
          Chargement...
        </div>
      ) : disputes.length === 0 ? (
        <div className="bg-white rounded-3xl p-8 border border-[#E8DEC9] text-center">
          <CheckCircle2 className="w-10 h-10 text-[#2E8B57] mx-auto mb-2" />
          <h2 className="text-base font-bold text-[#1C1814]">Aucun litige actif</h2>
          <p className="text-xs text-[#5C5343] mt-1">
            Toutes les réclamations et incidents ont été traités.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {disputes.map((d) => (
            <div
              key={d.id}
              className="bg-white rounded-2xl p-5 border border-[#E8DEC9] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-black text-xs text-[#DE5E06]">
                    {d.order?.trackingNumber}
                  </span>
                  <Badge variant={d.status === "RESOLVED" ? "success" : "warning"}>
                    {d.status}
                  </Badge>
                  <span className="text-xs text-[#7D725E]">{d.reason}</span>
                </div>
                <p className="text-xs font-semibold text-[#1C1814]">{d.description}</p>
                {d.resolution && (
                  <p className="text-[11px] text-[#2E8B57] mt-1">
                    Résolution : {d.resolution}
                  </p>
                )}
              </div>
              {d.status !== "RESOLVED" && (
                <Button size="sm" onClick={() => handleResolve(d.id)}>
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
