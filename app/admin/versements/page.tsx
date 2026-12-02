"use client";

import * as React from "react";
import { toast } from "sonner";
import { Badge } from "../../../components/ui/badge";
import { Button } from "../../../components/ui/button";
import { adminApi } from "../../../lib/api/client";
import { formatXOF } from "../../../lib/utils/format-xof";

export default function AdminVersementsPage() {
  const [payouts, setPayouts] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [processingId, setProcessingId] = React.useState<string | null>(null);

  const loadPayouts = React.useCallback(async () => {
    setLoading(true);
    try {
      const list = await adminApi.listPayouts();
      setPayouts(list || []);
    } catch {
      setPayouts([]);
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    loadPayouts();
  }, [loadPayouts]);

  const handleProcess = async (
    payoutId: string,
    status: "COMPLETED" | "REJECTED"
  ) => {
    let externalRef: string | undefined;
    let rejectionReason: string | undefined;

    if (status === "COMPLETED") {
      const ref = window.prompt("Référence du transfert Mobile Money (optionnel) :", "");
      if (ref === null) return;
      externalRef = ref.trim() || undefined;
    } else {
      const reason = window.prompt(
        "Motif du rejet (le solde du livreur sera recrédité) :",
        "Numéro Mobile Money invalide"
      );
      if (reason === null) return;
      rejectionReason = reason.trim() || "Rejeté par l'administration";
    }

    setProcessingId(payoutId);
    try {
      await adminApi.processPayout(payoutId, {
        status,
        externalRef,
        rejectionReason,
      });
      toast.success(
        status === "COMPLETED"
          ? "Versement validé !"
          : "Versement rejeté et solde livreur recrédité."
      );
      await loadPayouts();
    } catch (err: any) {
      toast.error(err?.message || "Erreur lors du traitement du versement.");
    } finally {
      setProcessingId(null);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-5">
      <div>
        <h1 className="text-xl sm:text-2xl font-black text-[#121115]">
          Versements Livreurs ({payouts.length})
        </h1>
        <p className="text-xs text-[#7A7468] mt-0.5">
          Demandes de retrait Mobile Money soumises par les livreurs.
        </p>
      </div>

      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E8DEC9] space-y-3">
        {loading ? (
          <p className="text-xs text-[#5C5343]">Chargement des demandes...</p>
        ) : payouts.length === 0 ? (
          <p className="text-xs text-[#5C5343]">Aucune demande de versement.</p>
        ) : (
          payouts.map((p) => (
            <div
              key={p.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8DEC9]"
            >
              <div className="space-y-1 text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-extrabold text-sm text-[#121115]">
                    {p.rider?.user?.name || "Livreur"}
                  </span>
                  <Badge
                    variant={
                      p.status === "COMPLETED"
                        ? "success"
                        : p.status === "REJECTED"
                        ? "danger"
                        : "warning"
                    }
                  >
                    {p.status}
                  </Badge>
                </div>
                <p className="text-[#4A463D]">
                  <strong>{formatXOF(p.amountXOF)}</strong> • {p.channel} ({p.destinationPhone})
                </p>
                {p.externalRef && (
                  <p className="text-[#7A7468]">Réf : {p.externalRef}</p>
                )}
              </div>

              {(p.status === "PENDING" || p.status === "PROCESSING") && (
                <div className="flex items-center gap-2 shrink-0">
                  <Button
                    size="sm"
                    disabled={processingId === p.id}
                    onClick={() => handleProcess(p.id, "COMPLETED")}
                    className="h-9 text-xs"
                  >
                    Valider envoi
                  </Button>
                  <Button
                    size="sm"
                    variant="danger"
                    disabled={processingId === p.id}
                    onClick={() => handleProcess(p.id, "REJECTED")}
                    className="h-9 text-xs"
                  >
                    Rejeter
                  </Button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
