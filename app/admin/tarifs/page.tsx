"use client";

import * as React from "react";
import { toast } from "sonner";
import { Button } from "../../../components/ui/button";
import { adminApi, catalogApi } from "../../../lib/api/client";
import { formatXOF } from "../../../lib/utils/format-xof";

export default function AdminTarifsPage() {
  const [zones, setZones] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [saving, setSaving] = React.useState(false);

  const [rules, setRules] = React.useState({
    interZoneSurchargeXOF: 500,
    urgentSurchargeXOF: 500,
    fragileSurchargeXOF: 200,
    perKmRateXOF: 150,
  });

  React.useEffect(() => {
    Promise.all([
      catalogApi.listZones("Daloa").catch(() => []),
      catalogApi
        .estimatePrice({
          categorySlug: "colis",
          pickupZone: "centre-marche",
          dropoffZone: "tazibouo",
          isUrgent: true,
          isFragile: true,
        })
        .catch(() => null),
    ])
      .then(([zonesList, sampleQuote]) => {
        if (Array.isArray(zonesList)) setZones(zonesList);
        if (sampleQuote?.breakdown) {
          setRules((prev) => ({
            ...prev,
            interZoneSurchargeXOF:
              sampleQuote.breakdown.zoneSurchargeXOF ?? prev.interZoneSurchargeXOF,
            urgentSurchargeXOF:
              sampleQuote.breakdown.urgentSurchargeXOF ?? prev.urgentSurchargeXOF,
            fragileSurchargeXOF:
              sampleQuote.breakdown.fragileSurchargeXOF ?? prev.fragileSurchargeXOF,
          }));
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSaveRules = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await adminApi.updatePricingRules(rules);
      toast.success("Règles tarifaires enregistrées sur le serveur.");
    } catch (err: any) {
      toast.error(err?.message || "Impossible de mettre à jour la grille tarifaire.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-5">
      <div>
        <h1 className="text-xl sm:text-2xl font-black text-[#121115]">
          Grille Tarifaire — Daloa & Environs
        </h1>
        <p className="text-xs text-[#7A7468] mt-0.5">
          Suppléments dynamiques et zones tarifaires chargés depuis l&apos;API.
        </p>
      </div>

      {/* Formulaire de mise à jour des règles */}
      <form
        onSubmit={handleSaveRules}
        className="bg-white rounded-2xl p-4 sm:p-6 border border-[#E8DEC9] space-y-4"
      >
        <h2 className="font-extrabold text-base text-[#1C1814]">
          Paramètres de calcul des courses (FCFA)
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <label className="space-y-1 block">
            <span className="font-bold text-[#5C5343]">Supplément inter-quartiers</span>
            <input
              type="number"
              min={0}
              step={50}
              value={rules.interZoneSurchargeXOF}
              onChange={(e) =>
                setRules({ ...rules, interZoneSurchargeXOF: Number(e.target.value) })
              }
              className="w-full h-11 px-3.5 rounded-xl bg-[#FAF7F2] border border-[#E8DEC9] font-bold text-[#1C1814]"
            />
          </label>

          <label className="space-y-1 block">
            <span className="font-bold text-[#5C5343]">Option Express / Urgent</span>
            <input
              type="number"
              min={0}
              step={50}
              value={rules.urgentSurchargeXOF}
              onChange={(e) =>
                setRules({ ...rules, urgentSurchargeXOF: Number(e.target.value) })
              }
              className="w-full h-11 px-3.5 rounded-xl bg-[#FAF7F2] border border-[#E8DEC9] font-bold text-[#1C1814]"
            />
          </label>

          <label className="space-y-1 block">
            <span className="font-bold text-[#5C5343]">Option Colis fragile</span>
            <input
              type="number"
              min={0}
              step={50}
              value={rules.fragileSurchargeXOF}
              onChange={(e) =>
                setRules({ ...rules, fragileSurchargeXOF: Number(e.target.value) })
              }
              className="w-full h-11 px-3.5 rounded-xl bg-[#FAF7F2] border border-[#E8DEC9] font-bold text-[#1C1814]"
            />
          </label>

          <label className="space-y-1 block">
            <span className="font-bold text-[#5C5343]">Tarif kilométrique additionnel</span>
            <input
              type="number"
              min={0}
              step={25}
              value={rules.perKmRateXOF}
              onChange={(e) =>
                setRules({ ...rules, perKmRateXOF: Number(e.target.value) })
              }
              className="w-full h-11 px-3.5 rounded-xl bg-[#FAF7F2] border border-[#E8DEC9] font-bold text-[#1C1814]"
            />
          </label>
        </div>

        <div className="pt-2">
          <Button type="submit" size="sm" disabled={saving}>
            {saving ? "Enregistrement..." : "Mettre à jour les règles tarifaires"}
          </Button>
        </div>
      </form>

      {/* Zones de Daloa issues de la base */}
      <div className="bg-white rounded-3xl p-6 border border-[#E8DEC9] shadow-sm space-y-3">
        <h2 className="font-extrabold text-base text-[#1C1814]">
          Zones desservies à Daloa ({zones.length})
        </h2>

        {loading ? (
          <p className="text-xs text-[#5C5343]">Chargement des zones...</p>
        ) : zones.length === 0 ? (
          <p className="text-xs text-[#5C5343]">Aucune zone configurée.</p>
        ) : (
          zones.map((z) => (
            <div
              key={z.id || z.slug}
              className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E8DEC9] last:border-b-0 last:pb-0"
            >
              <div>
                <span className="font-bold text-sm text-[#1C1814] block">{z.name}</span>
                <span className="text-xs text-[#7D725E]">
                  {(z.popularQuartiers || []).join(" • ")}
                </span>
              </div>
              <span className="font-black text-xs text-[#E52E2D]">
                {z.surchargeXOF > 0
                  ? `+${formatXOF(z.surchargeXOF)}`
                  : "Sans supplément zone"}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
