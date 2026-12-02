"use client";

import * as React from "react";
import { adminApi } from "../../../lib/api/client";
import { formatXOF } from "../../../lib/utils/format-xof";

export default function AdminStatistiquesPage() {
  const [stats, setStats] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    adminApi
      .getStats()
      .then((res) => setStats(res))
      .catch(() => setStats(null))
      .finally(() => setLoading(false));
  }, []);

  const kpis = stats?.kpis;

  return (
    <div className="max-w-6xl mx-auto space-y-5">
      <div>
        <h1 className="text-xl sm:text-2xl font-black text-[#121115]">
          Statistiques & Performances
        </h1>
        <p className="text-xs text-[#7A7468] mt-0.5">
          Indicateurs temps réel calculés depuis l&apos;API Sika Livraison.
        </p>
      </div>

      {loading ? (
        <div className="bg-white rounded-3xl p-8 border border-[#E8DEC9] text-center text-xs text-[#5C5343]">
          Chargement des statistiques...
        </div>
      ) : !kpis ? (
        <div className="bg-white rounded-3xl p-8 border border-[#E8DEC9] text-center text-xs text-[#5C5343]">
          Connectez-vous en tant qu&apos;administrateur pour consulter les statistiques.
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-[#E8DEC9] shadow-sm">
            <span className="text-xs font-bold text-[#7D725E] block">
              Courses livrées au total
            </span>
            <span className="text-2xl font-black text-[#2E8B57] mt-1 block">
              {kpis.totalDeliveredCount ?? 0}
            </span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#E8DEC9] shadow-sm">
            <span className="text-xs font-bold text-[#7D725E] block">
              Commandes en cours
            </span>
            <span className="text-2xl font-black text-[#1C1814] mt-1 block">
              {kpis.activeOrdersCount ?? 0}
            </span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#E8DEC9] shadow-sm">
            <span className="text-xs font-bold text-[#7D725E] block">
              Livreurs actifs / inscrits
            </span>
            <span className="text-2xl font-black text-[#E52E2D] mt-1 block">
              {kpis.onlineRidersCount ?? 0} / {kpis.totalRidersCount ?? 0}
            </span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#E8DEC9] shadow-sm">
            <span className="text-xs font-bold text-[#7D725E] block">
              Volume d&apos;affaires du jour
            </span>
            <span className="text-2xl font-black text-[#1C1814] mt-1 block">
              {formatXOF(kpis.todayVolumeXOF || 0)}
            </span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#E8DEC9] shadow-sm">
            <span className="text-xs font-bold text-[#7D725E] block">
              Commissions du jour
            </span>
            <span className="text-2xl font-black text-[#2E8B57] mt-1 block">
              {formatXOF(kpis.todayCommissionXOF || 0)}
            </span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#E8DEC9] shadow-sm">
            <span className="text-xs font-bold text-[#7D725E] block">
              Litiges ouverts / Versements
            </span>
            <span className="text-2xl font-black text-[#1C1814] mt-1 block">
              {kpis.openDisputesCount ?? 0} / {kpis.pendingPayoutsCount ?? 0}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
