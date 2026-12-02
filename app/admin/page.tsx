"use client";

import * as React from "react";
import Link from "next/link";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { AdminOtpLivePanel } from "../../components/sections/admin-otp-live-panel";
import { ORDER_STATUS_CONFIG, OrderStatus } from "../../config/order-status";
import { useAuth } from "../../context/auth-context";
import { adminApi } from "../../lib/api/client";
import { formatXOF } from "../../lib/utils/format-xof";
import {
  ArrowRight,
  Package,
  Bike,
  TrendingUp,
  AlertTriangle,
  RefreshCw,
  ChevronRight,
} from "lucide-react";

export default function AdminDashboardPage() {
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  const [stats, setStats] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(true);
  const [refreshing, setRefreshing] = React.useState(false);

  const loadStats = React.useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    try {
      const res = await adminApi.getStats();
      setStats(res);
    } catch {
      // ignore
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  React.useEffect(() => {
    if (authLoading) return;
    if (!isAuthenticated || user?.role !== "ADMIN") {
      setLoading(false);
      return;
    }
    loadStats();
  }, [authLoading, isAuthenticated, user?.role, loadStats]);

  if (!authLoading && (!isAuthenticated || user?.role !== "ADMIN")) {
    return (
      <div className="max-w-md mx-auto py-12">
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E8DEC9] text-center space-y-4">
          <h1 className="text-xl font-black text-[#121115]">
            Accès Administrateur requis
          </h1>
          <p className="text-xs text-[#4A463D] leading-relaxed">
            Connectez-vous avec votre compte superviseur pour accéder au backoffice Sika Livraison.
          </p>
          <Link href="/connexion?mode=admin" className="block">
            <Button fullWidth>Se connecter en Administrateur</Button>
          </Link>
        </div>
      </div>
    );
  }

  if (loading || !stats) {
    return (
      <div className="max-w-6xl mx-auto space-y-5 animate-pulse">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-28 rounded-2xl bg-white border border-[#E8DEC9]"
            />
          ))}
        </div>
        <div className="h-64 rounded-2xl bg-white border border-[#E8DEC9]" />
      </div>
    );
  }

  const { kpis, recentOrders } = stats;

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* En-tête & Action rapide */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-[#121115] tracking-tight">
            Tableau de bord
          </h1>
          <p className="text-xs text-[#7A7468] mt-0.5">
            Activité en temps réel de la flotte et des courses à Daloa.
          </p>
        </div>

        <button
          type="button"
          onClick={() => loadStats(true)}
          disabled={refreshing}
          className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl bg-white border border-[#E8DEC9] text-xs font-bold text-[#4A463D] hover:text-[#121115] cursor-pointer"
        >
          <RefreshCw
            className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`}
          />
          <span>Actualiser</span>
        </button>
      </div>

      {/* Relais OTP Live (s'affiche s'il y a un code en attente) */}
      <AdminOtpLivePanel onlyActive={true} />

      {/* Grille KPI (2x2 sur mobile, 4 colonnes sur desktop) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <Link
          href="/admin/commandes"
          className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E8DEC9] hover:border-[#E52E2D]/50 transition-colors"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-[#7A7468]">
              Courses actives
            </span>
            <div className="w-8 h-8 rounded-xl bg-[#FEECEB] text-[#E52E2D] flex items-center justify-center">
              <Package className="w-4 h-4" />
            </div>
          </div>
          <span className="text-2xl sm:text-3xl font-black text-[#121115] tabular-nums block">
            {kpis.activeOrdersCount}
          </span>
          <span className="text-[11px] text-emerald-700 font-semibold mt-1 block">
            {kpis.totalDeliveredCount} livrées au total
          </span>
        </Link>

        <Link
          href="/admin/livreurs"
          className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E8DEC9] hover:border-[#E52E2D]/50 transition-colors"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-[#7A7468]">
              Livreurs en ligne
            </span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Bike className="w-4 h-4" />
            </div>
          </div>
          <span className="text-2xl sm:text-3xl font-black text-[#121115] tabular-nums block">
            {kpis.onlineRidersCount}
          </span>
          <span className="text-[11px] text-[#7A7468] font-medium mt-1 block">
            Sur {kpis.totalRidersCount} inscrit(s)
          </span>
        </Link>

        <Link
          href="/admin/statistiques"
          className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E8DEC9] hover:border-[#E52E2D]/50 transition-colors"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-[#7A7468]">
              Volume du jour
            </span>
            <div className="w-8 h-8 rounded-xl bg-[#FAF7F2] text-[#121115] flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <span className="text-xl sm:text-2xl font-black text-[#121115] tabular-nums block truncate">
            {formatXOF(kpis.todayVolumeXOF || 0)}
          </span>
          <span className="text-[11px] text-emerald-700 font-semibold mt-1 block">
            Com. : {formatXOF(kpis.todayCommissionXOF || 0)}
          </span>
        </Link>

        <Link
          href="/admin/versements"
          className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E8DEC9] hover:border-[#E52E2D]/50 transition-colors"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-[#7A7468]">
              Alertes & Retraits
            </span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <span className="text-2xl sm:text-3xl font-black text-[#121115] tabular-nums block">
            {(kpis.openDisputesCount || 0) + (kpis.pendingPayoutsCount || 0)}
          </span>
          <span className="text-[11px] text-[#7A7468] font-medium mt-1 block">
            {kpis.openDisputesCount} litige(s) • {kpis.pendingPayoutsCount} retrait(s)
          </span>
        </Link>
      </div>

      {/* Commandes récentes */}
      <div className="bg-white rounded-2xl border border-[#E8DEC9] overflow-hidden">
        <div className="px-4 sm:px-6 py-4 border-b border-[#E8DEC9] flex items-center justify-between">
          <div>
            <h2 className="font-black text-sm sm:text-base text-[#121115]">
              Dernières commandes
            </h2>
            <p className="text-[11px] text-[#7A7468] hidden sm:block">
              Cliquez sur une course pour ouvrir le dispatch ou le suivi détaillé.
            </p>
          </div>
          <Link
            href="/admin/commandes"
            className="text-xs font-bold text-[#E52E2D] hover:underline inline-flex items-center gap-1"
          >
            <span>Voir tout</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {recentOrders.length === 0 ? (
          <div className="p-8 text-center text-xs text-[#7A7468]">
            Aucune commande enregistrée pour le moment.
          </div>
        ) : (
          <>
            {/* VUE MOBILE : Cartes épurées sans scroll horizontal */}
            <div className="divide-y divide-[#E8DEC9]/70 md:hidden">
              {recentOrders.map((o: any) => {
                const statusMeta =
                  ORDER_STATUS_CONFIG[o.status as OrderStatus] ||
                  ORDER_STATUS_CONFIG.PENDING;
                return (
                  <Link
                    key={o.id}
                    href={`/admin/commandes/${o.id}`}
                    className="block p-4 hover:bg-[#FAF7F2] active:bg-[#FAF7F2] transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="font-black text-xs text-[#E52E2D]">
                          {o.trackingNumber}
                        </span>
                        <Badge
                          variant={
                            o.status === "DELIVERED"
                              ? "success"
                              : o.status === "CANCELLED"
                              ? "danger"
                              : "warning"
                          }
                        >
                          {statusMeta.label}
                        </Badge>
                      </div>
                      <span className="font-black text-sm text-[#121115] tabular-nums shrink-0">
                        {formatXOF(o.pricing.priceXOF)}
                      </span>
                    </div>

                    <p className="text-xs font-bold text-[#121115] truncate">
                      {o.pickup.commune} → {o.dropoff.commune}
                    </p>

                    <div className="flex items-center justify-between mt-1.5 text-[11px] text-[#7A7468]">
                      <span className="truncate">
                        {o.customerName} • {o.rider?.name || "En attente de livreur"}
                      </span>
                      <ChevronRight className="w-4 h-4 shrink-0" />
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* VUE DESKTOP : Table SaaS Pro */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#FAF7F2] border-b border-[#E8DEC9] text-[11px] uppercase tracking-wider text-[#7A7468]">
                  <tr>
                    <th className="py-3 px-5 font-bold">Référence</th>
                    <th className="py-3 px-4 font-bold">Client</th>
                    <th className="py-3 px-4 font-bold">Trajet (A → B)</th>
                    <th className="py-3 px-4 font-bold">Livreur</th>
                    <th className="py-3 px-4 font-bold text-right">Montant</th>
                    <th className="py-3 px-4 font-bold">Statut</th>
                    <th className="py-3 px-5 font-bold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8DEC9]/60">
                  {recentOrders.map((o: any) => {
                    const statusMeta =
                      ORDER_STATUS_CONFIG[o.status as OrderStatus] ||
                      ORDER_STATUS_CONFIG.PENDING;
                    return (
                      <tr
                        key={o.id}
                        className="hover:bg-[#FAF7F2]/80 transition-colors"
                      >
                        <td className="py-3.5 px-5 font-black text-[#E52E2D] whitespace-nowrap">
                          {o.trackingNumber}
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="font-bold text-[#121115] block">
                            {o.customerName}
                          </span>
                          <span className="text-[11px] text-[#7A7468]">
                            {o.customerPhone}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-[#4A463D]">
                          <span className="font-semibold text-[#121115]">
                            {o.pickup.commune}
                          </span>{" "}
                          → {o.dropoff.commune}
                        </td>
                        <td className="py-3.5 px-4 font-semibold text-[#121115]">
                          {o.rider?.name || (
                            <span className="text-[#7A7468] font-normal">
                              Non assigné
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 px-4 font-black text-[#121115] text-right tabular-nums whitespace-nowrap">
                          {formatXOF(o.pricing.priceXOF)}
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap">
                          <Badge
                            variant={
                              o.status === "DELIVERED"
                                ? "success"
                                : o.status === "CANCELLED"
                                ? "danger"
                                : "warning"
                            }
                          >
                            {statusMeta.label}
                          </Badge>
                        </td>
                        <td className="py-3.5 px-5 text-right whitespace-nowrap">
                          <Link
                            href={`/admin/commandes/${o.id}`}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#FAF7F2] border border-[#E8DEC9] text-xs font-bold text-[#121115] hover:border-[#E52E2D] hover:text-[#E52E2D] transition-colors"
                          >
                            <span>Gérer</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
