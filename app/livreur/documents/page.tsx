"use client";

import * as React from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Button } from "../../../components/ui/button";
import { Badge } from "../../../components/ui/badge";
import { ridersApi } from "../../../lib/api/client";
import { FileText, CheckCircle2, Clock, ChevronLeft } from "lucide-react";

const DOC_TYPES = [
  { type: "CNI", label: "Pièce d'identité (CNI / Attestation)" },
  { type: "DRIVER_LICENSE", label: "Permis de conduire" },
  { type: "VEHICLE_REGISTRATION", label: "Carte grise / Vignette moto" },
  { type: "INSURANCE", label: "Assurance en cours de validité" },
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
      toast.success("Pièce transmise pour vérification !");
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
    <div className="container max-w-2xl mx-auto px-4 py-5 sm:py-8 space-y-5">
      <div>
        <Link
          href="/livreur/profil"
          className="inline-flex items-center gap-1 text-xs font-bold text-[#4A463D] hover:text-[#121115] mb-3"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Retour au profil</span>
        </Link>
        <h1 className="text-xl sm:text-2xl font-black text-[#121115]">
          Mes pièces justificatives
        </h1>
        <p className="text-xs text-[#7A7468]">
          Documents requis pour valider votre compte livreur Sika.
        </p>
      </div>

      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E8DEC9] space-y-2.5">
        {DOC_TYPES.map((item) => {
          const existing = docs.find((d) => d.type === item.type);
          return (
            <div
              key={item.type}
              className="flex items-center justify-between gap-2 p-3.5 rounded-xl bg-[#FAF7F2] border border-[#E8DEC9]"
            >
              <div className="flex items-center gap-3">
                <FileText className="w-4 h-4 text-[#E52E2D] shrink-0" />
                <div>
                  <span className="text-xs font-bold text-[#121115] block">
                    {item.label}
                  </span>
                  <span className="text-[11px] text-[#7A7468]">
                    {existing
                      ? `N° ${existing.documentNumber || "fourni"}`
                      : "Non transmis"}
                  </span>
                </div>
              </div>
              {existing?.status === "APPROVED" ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              ) : existing ? (
                <Badge variant="warning">{existing.status}</Badge>
              ) : (
                <Clock className="w-4 h-4 text-[#7A7468] shrink-0" />
              )}
            </div>
          );
        })}
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E8DEC9] space-y-3.5"
      >
        <h2 className="text-sm font-extrabold text-[#121115]">
          Envoyer ou mettre à jour une pièce
        </h2>
        <select
          value={selectedType}
          onChange={(e) => setSelectedType(e.target.value as any)}
          className="w-full h-11 px-3.5 rounded-xl bg-[#FAF7F2] border border-[#E8DEC9] text-xs font-bold text-[#121115] focus:bg-white focus:outline-none focus:border-[#E52E2D]"
        >
          {DOC_TYPES.map((d) => (
            <option key={d.type} value={d.type}>
              {d.label}
            </option>
          ))}
        </select>

        <input
          type="text"
          placeholder="Numéro de pièce ou permis (optionnel)"
          value={documentNumber}
          onChange={(e) => setDocumentNumber(e.target.value)}
          className="w-full h-11 px-3.5 rounded-xl bg-[#FAF7F2] border border-[#E8DEC9] text-xs text-[#121115] focus:bg-white focus:outline-none focus:border-[#E52E2D]"
        />

        <input
          type="url"
          placeholder="Lien photo / scan du document (https://...)"
          value={fileUrl}
          onChange={(e) => setFileUrl(e.target.value)}
          required
          className="w-full h-11 px-3.5 rounded-xl bg-[#FAF7F2] border border-[#E8DEC9] text-xs text-[#121115] focus:bg-white focus:outline-none focus:border-[#E52E2D]"
        />

        <Button type="submit" size="md" fullWidth disabled={submitting}>
          {submitting ? "Envoi..." : "Enregistrer le document"}
        </Button>
      </form>
    </div>
  );
}
