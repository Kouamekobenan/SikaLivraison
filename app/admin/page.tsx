"use client";

import * as React from "react";
import Link from "next/link";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { AdminOtpLivePanel } from "../../components/sections/admin-otp-live-panel";
import { useAuth } from "../../context/auth-context";
import { adminApi } from "../../lib/api/client";
import { formatXOF } from "../../lib/utils/format-xof";
import { ArrowRight, TrendingUp } from "lucide-react";

export default function AdminDashboardPage() {
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  const [stats, setStats] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    if (authLoading) return;
    if (!isAuthenticated || user?.role !== "ADMIN") {
      setLoading(false);
      return;
    }

    adminApi
      .getStats()
      .then((res) => setStats(res))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [authLoading, isAuthenticated, user?.role]);

  if (!authLoading && (!isAuthenticated || user?.role !== "ADMIN")) {
    return (
      <div className="max-w-lg mx-auto py-12 text-center space-y-4">
        <div className="bg-white rounded-3xl p-8 border border-[#E8DEC9] shadow-sm space-y-3">
          <h1 className="text-xl font-black text-[#1C1814]">Accès Superviseur Requis</h1>
          <p className="text-xs text-[#5C5343]">
            Connectez-vous avec un compte Administrateur (`Accès Admin` sur la page Connexion) pour accéder à la supervision temps réel.
          </p>
          <Link href="/connexion">
            <Button>Aller à la connexion Admin</Button>
          </Link>
        </div>
      </div>
    );
  }

  if (loading || !stats) {
    return (
      <div className="max-w-5xl mx-auto py-12 text-center text-xs font-bold text-[#5C5343]">
        Chargement de la supervision en direct...
      </div>
    );
  }

  const { kpis, recentOrders } = stats;

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-[#1C1814]">
          Supervision FindLiv / Sika
        </h1>
        <p className="text-xs text-[#5C5343] mt-0.5">
          Activité en direct connectée à PostgreSQL.
        </p>
      </div>

      {/* Live OTP Relay Banner (shows automatically whenever an OTP is awaiting dispatch) */}
      <AdminOtpLivePanel onlyActive={true} />

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-[#E8DEC9] shadow-sm">
          <span className="text-xs font-bold text-[#7D725E] block">Commandes en cours</span>
          <span className="text-2xl font-black text-[#1C1814] block mt-1">
            {kpis.activeOrdersCount}
          </span>
          <span className="text-[10px] text-[#2E8B57] font-semibold flex items-center gap-1 mt-1">
            <TrendingUp className="w-3 h-3" /> {kpis.totalDeliveredCount} livrées au total
          </span>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-[#E8DEC9] shadow-sm">
          <span className="text-xs font-bold text-[#7D725E] block">Livreurs en ligne</span>
          <span className="text-2xl font-black text-[#DE5E06] block mt-1">
            {kpis.onlineRidersCount}
          </span>
          <span className="text-[10px] text-[#5C5343] mt-1 block">
            Sur {kpis.totalRidersCount} inscrit(s)
          </span>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-[#E8DEC9] shadow-sm">
          <span className="text-xs font-bold text-[#7D725E] block">Volume du jour</span>
          <span className="text-2xl font-black text-[#1C1814] block mt-1">
            {formatXOF(kpis.todayVolumeXOF)}
          </span>
          <span className="text-[10px] text-[#2E8B57] mt-1 block">
            Commissions : {formatXOF(kpis.todayCommissionXOF)}
          </span>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-[#E8DEC9] shadow-sm">
          <span className="text-xs font-bold text-[#7D725E] block">Litiges ouverts</span>
          <span className="text-2xl font-black text-[#2E8B57] block mt-1">
            {kpis.openDisputesCount}
          </span>
          <span className="text-[10px] text-[#5C5343] mt-1 block">
            {kpis.pendingPayoutsCount} versement(s) en attente
          </span>
        </div>
      </div>

      {/* Recent Orders Table */}
      <div className="bg-white rounded-3xl p-6 border border-[#E8DEC9] shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-extrabold text-base text-[#1C1814]">
            Dernières commandes enregistrées
          </h2>
          <Link
            href="/admin/commandes"
            className="text-xs font-bold text-[#DE5E06] hover:underline flex items-center gap-1"
          >
            Voir tout <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#E8DEC9] text-[#7D725E]">
                <th className="pb-3 font-bold">RÉF</th>
                <th className="pb-3 font-bold">DEMANDEUR</th>
                <th className="pb-3 font-bold">ENLÈVEMENT (A)</th>
                <th className="pb-3 font-bold">DESTINATAIRE (B)</th>
                <th className="pb-3 font-bold">LIVREUR</th>
                <th className="pb-3 font-bold">MONTANT</th>
                <th className="pb-3 font-bold">STATUT</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8DEC9]/50">
              {recentOrders.map((o: any) => (
                <tr key={o.id} className="hover:bg-[#FBF5E8]">
                  <td className="py-3 font-black text-[#DE5E06]">{o.trackingNumber}</td>
                  <td className="py-3 font-bold text-[#1C1814]">{o.customerName}</td>
                  <td className="py-3 text-[#5C5343]">{o.pickup.commune}</td>
                  <td className="py-3 text-[#5C5343]">{o.dropoff.commune}</td>
                  <td className="py-3 font-semibold text-[#1C1814]">
                    {o.rider?.name || "Non assigné"}
                  </td>
                  <td className="py-3 font-black text-[#1C1814]">
                    {formatXOF(o.pricing.priceXOF)}
                  </td>
                  <td className="py-3">
                    <Badge variant={o.status === "DELIVERED" ? "success" : "warning"}>
                      {o.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
