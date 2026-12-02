"use client";

import * as React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { toast } from "sonner";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";
import { adminApi } from "../../../../lib/api/client";
import { formatXOF } from "../../../../lib/utils/format-xof";
import {
  ArrowLeft,
  CheckCircle2,
  Ban,
  PauseCircle,
  FileText,
  ExternalLink,
} from "lucide-react";

export default function AdminRiderDetailPage() {
  const params = useParams();
  const riderId = params?.id as string;

  const [rider, setRider] = React.useState<any | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [updating, setUpdating] = React.useState(false);

  const loadRider = React.useCallback(async () => {
    if (!riderId) return;
    setLoading(true);
    try {
      const list = await adminApi.listRiders();
      const found =
        (list || []).find((r: any) => r.id === riderId || r.userId === riderId) || null;
      setRider(found);
    } catch {
      setRider(null);
    } finally {
      setLoading(false);
    }
  }, [riderId]);

  React.useEffect(() => {
    loadRider();
  }, [loadRider]);

  const handleUpdateStatus = async (
    status: "VERIFIED" | "SUSPENDED" | "REJECTED"
  ) => {
    if (!rider) return;
    let rejectionReason: string | undefined;
    if (status === "REJECTED") {
      const input = window.prompt("Motif du rejet / désactivation :", "Dossier incomplet");
      if (input === null) return;
      rejectionReason = input;
    }

    setUpdating(true);
    try {
      await adminApi.verifyRider(rider.id, { status, rejectionReason });
      toast.success(`Statut mis à jour : ${status}`);
      await loadRider();
    } catch (err: any) {
      toast.error(err?.message || "Erreur lors de la mise à jour du livreur.");
    } finally {
      setUpdating(false);
    }
  };

  const handleReviewDoc = async (docId: string, status: "APPROVED" | "REJECTED") => {
    let rejectionReason: string | undefined;
    if (status === "REJECTED") {
      const input = window.prompt("Motif du rejet du document :", "Document illisible");
      if (input === null) return;
      rejectionReason = input;
    }
    try {
      await adminApi.reviewDocument(docId, { status, rejectionReason });
      toast.success(`Pièce ${status === "APPROVED" ? "approuvée" : "rejetée"}.`);
      await loadRider();
    } catch (err: any) {
      toast.error(err?.message || "Impossible de mettre à jour le document.");
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Link
        href="/admin/livreurs"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5C5343] hover:text-[#1C1814]"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Retour aux livreurs</span>
      </Link>

      {loading ? (
        <div className="bg-white rounded-3xl p-8 border border-[#E8DEC9] text-center text-xs text-[#5C5343]">
          Chargement du profil livreur...
        </div>
      ) : !rider ? (
        <div className="bg-white rounded-3xl p-8 border border-[#E8DEC9] text-center space-y-3">
          <p className="text-sm font-bold text-[#1C1814]">Livreur introuvable</p>
          <Link href="/admin/livreurs">
            <Button size="sm">Retour à la flotte</Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="bg-white rounded-3xl p-6 border border-[#E8DEC9] shadow-sm space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E8DEC9]">
              <div>
                <h1 className="text-2xl font-black text-[#1C1814]">
                  {rider.user?.name || "Livreur Sika"}
                </h1>
                <p className="text-xs text-[#5C5343] mt-0.5">
                  {rider.user?.phone} • Note ⭐ {rider.rating ?? 5.0}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Badge
                  variant={
                    rider.verificationStatus === "VERIFIED"
                      ? "success"
                      : rider.verificationStatus === "REJECTED"
                      ? "danger"
                      : "warning"
                  }
                >
                  {rider.verificationStatus}
                </Badge>
                <Badge variant={rider.isOnline ? "success" : "neutral"}>
                  {rider.isOnline ? "En ligne" : "Hors ligne"}
                </Badge>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-[#FBF5E8] space-y-1.5">
                <p>
                  <strong>Engin :</strong> {rider.vehicleType}{" "}
                  {rider.vehicleModel ? `— ${rider.vehicleModel}` : ""}
                </p>
                <p>
                  <strong>Immatriculation :</strong> {rider.plateNumber || "Non renseignée"}
                </p>
                <p>
                  <strong>Zone principale :</strong> {rider.primaryZone || "Daloa"}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#FBF5E8] space-y-1.5">
                <p>
                  <strong>Courses achevées :</strong> {rider.completedDeliveries || 0}
                </p>
                <p>
                  <strong>Portefeuille gains :</strong>{" "}
                  {formatXOF(rider.walletBalanceXOF || 0)}
                </p>
                <p>
                  <strong>Cash détenu à reverser :</strong>{" "}
                  {formatXOF(rider.cashOnHandXOF || 0)}
                </p>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              {rider.verificationStatus !== "VERIFIED" && (
                <Button
                  size="sm"
                  onClick={() => handleUpdateStatus("VERIFIED")}
                  disabled={updating}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Valider le dossier KYC</span>
                </Button>
              )}
              {rider.verificationStatus !== "SUSPENDED" && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleUpdateStatus("SUSPENDED")}
                  disabled={updating}
                >
                  <PauseCircle className="w-4 h-4" />
                  <span>Suspendre temporairement</span>
                </Button>
              )}
              {rider.verificationStatus !== "REJECTED" && (
                <Button
                  size="sm"
                  variant="danger"
                  onClick={() => handleUpdateStatus("REJECTED")}
                  disabled={updating}
                >
                  <Ban className="w-4 h-4" />
                  <span>Rejeter / Désactiver</span>
                </Button>
              )}
            </div>
          </div>

          {/* Pièces justificatives KYC */}
          <div className="bg-white rounded-3xl p-6 border border-[#E8DEC9] shadow-sm space-y-4">
            <h2 className="font-extrabold text-base text-[#1C1814]">
              Pièces justificatives soumises ({rider.documents?.length || 0})
            </h2>

            {!rider.documents || rider.documents.length === 0 ? (
              <p className="text-xs text-[#5C5343]">
                Aucune pièce justificative transmise pour le moment.
              </p>
            ) : (
              <div className="space-y-3">
                {rider.documents.map((doc: any) => (
                  <div
                    key={doc.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8DEC9]"
                  >
                    <div className="flex items-start gap-3">
                      <FileText className="w-4 h-4 text-[#E52E2D] mt-0.5 shrink-0" />
                      <div className="text-xs space-y-0.5">
                        <div className="flex items-center gap-2">
                          <strong className="text-[#121115]">{doc.type}</strong>
                          <Badge
                            variant={
                              doc.status === "APPROVED"
                                ? "success"
                                : doc.status === "REJECTED"
                                ? "danger"
                                : "warning"
                            }
                          >
                            {doc.status}
                          </Badge>
                        </div>
                        {doc.documentNumber && (
                          <p className="text-[#5C5343]">N° {doc.documentNumber}</p>
                        )}
                        {doc.fileUrl && (
                          <a
                            href={doc.fileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[#E52E2D] font-bold hover:underline"
                          >
                            <span>Ouvrir le justificatif</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {doc.status !== "APPROVED" && (
                        <Button
                          size="sm"
                          onClick={() => handleReviewDoc(doc.id, "APPROVED")}
                          className="h-9 text-xs"
                        >
                          Approuver
                        </Button>
                      )}
                      {doc.status !== "REJECTED" && (
                        <Button
                          size="sm"
                          variant="danger"
                          onClick={() => handleReviewDoc(doc.id, "REJECTED")}
                          className="h-9 text-xs"
                        >
                          Rejeter
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
