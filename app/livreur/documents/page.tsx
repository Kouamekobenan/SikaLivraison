"use client";

import * as React from "react";
import { toast } from "sonner";
import { Button } from "../../../components/ui/button";
import { Badge } from "../../../components/ui/badge";
import { ridersApi } from "../../../lib/api/client";
import { FileText, CheckCircle2, Clock } from "lucide-react";

const DOC_TYPES = [
  { type: "CNI", label: "Pièce d'identité (CNI / Passeport)" },
  { type: "DRIVER_LICENSE", label: "Permis de conduire (Catégorie A / B)" },
  { type: "VEHICLE_REGISTRATION", label: "Carte grise du véhicule" },
  { type: "INSURANCE", label: "Attestation d'assurance en cours" },
] as const;

export default function RiderDocumentsPage() {
  const [docs, setDocs] = React.useState<any[]>([]);
  const [selectedType, setSelectedType] = React.useState<
    "CNI" | "DRIVER_LICENSE" | "VEHICLE_REGISTRATION" | "INSURANCE"
  >("CNI");
  const [documentNumber, setDocumentNumber] = React.useState("");
  const [fileUrl, setFileUrl] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);

  const loadDocs = React.useCallback(async () => {
    try {
      const list = await ridersApi.listDocuments();
      setDocs(list || []);
    } catch {
      // ignore
    }
  }, []);

  React.useEffect(() => {
    loadDocs();
  }, [loadDocs]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fileUrl.trim()) return;
    setSubmitting(true);
    try {
      await ridersApi.submitDocument({
        type: selectedType,
        fileUrl: fileUrl.trim(),
        documentNumber: documentNumber.trim() || undefined,
      });
      toast.success("Pièce justificative transmise pour vérification !");
      setFileUrl("");
      setDocumentNumber("");
      loadDocs();
    } catch (err: any) {
      toast.error(err?.message || "Impossible d’enregistrer le document.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container max-w-2xl mx-auto px-4 py-6 space-y-6">
      <div>
        <h1 className="text-2xl font-black text-[#1C1814] mb-1">
          Mes Pièces KYC Pro
        </h1>
        <p className="text-xs text-[#5C5343]">
          Vérification administrative pour obtenir le badge Coursier Vérifié FindLiv.
        </p>
      </div>

      <div className="bg-white rounded-3xl p-6 border border-[#E8DEC9] shadow-sm space-y-3">
        {DOC_TYPES.map((item) => {
          const existing = docs.find((d) => d.type === item.type);
          return (
            <div
              key={item.type}
              className="flex items-center justify-between p-3.5 rounded-2xl bg-[#FBF5E8]"
            >
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-[#DE5E06]" />
                <div>
                  <span className="text-xs font-bold text-[#1C1814] block">
                    {item.label}
                  </span>
                  <span className="text-[10px] text-[#7D725E]">
                    {existing
                      ? `Réf: ${existing.documentNumber || "Fournie"}`
                      : "Non transmis"}
                  </span>
                </div>
              </div>
              {existing?.status === "APPROVED" ? (
                <CheckCircle2 className="w-5 h-5 text-[#2E8B57]" />
              ) : existing ? (
                <Badge variant="warning">{existing.status}</Badge>
              ) : (
                <Clock className="w-4 h-4 text-[#7D725E]" />
              )}
            </div>
          );
        })}
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-3xl p-6 border border-[#E8DEC9] shadow-sm space-y-4"
      >
        <h2 className="text-sm font-extrabold text-[#1C1814]">
          Ajouter ou mettre à jour une pièce
        </h2>
        <select
          value={selectedType}
          onChange={(e) => setSelectedType(e.target.value as any)}
          className="w-full h-11 px-3 rounded-xl bg-[#FAF7F2] border border-[#E8DEC9] text-xs font-bold text-[#1C1814]"
        >
          {DOC_TYPES.map((d) => (
            <option key={d.type} value={d.type}>
              {d.label}
            </option>
          ))}
        </select>

        <input
          type="text"
          placeholder="Numéro de pièce / permis (Optionnel)"
          value={documentNumber}
          onChange={(e) => setDocumentNumber(e.target.value)}
          className="w-full h-11 px-3 rounded-xl bg-[#FAF7F2] border border-[#E8DEC9] text-xs"
        />

        <input
          type="url"
          placeholder="Lien du scan ou photo du document (https://...)"
          value={fileUrl}
          onChange={(e) => setFileUrl(e.target.value)}
          required
          className="w-full h-11 px-3 rounded-xl bg-[#FAF7F2] border border-[#E8DEC9] text-xs"
        />

        <Button type="submit" fullWidth disabled={submitting}>
          {submitting ? "Envoi..." : "Soumettre le document"}
        </Button>
      </form>
    </div>
  );
}
