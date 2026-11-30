"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { useAuth } from "../../context/auth-context";
import { useRiderTracking } from "../../hooks/use-rider-tracking";
import { ridersApi } from "../../lib/api/client";
import { getRealtimeSocket } from "../../lib/realtime/channels";
import { formatXOF } from "../../lib/utils/format-xof";
import {
  Bike,
  Navigation,
  Power,
  TrendingUp,
} from "lucide-react";

export default function LivreurDashboardPage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();

  const [dashboard, setDashboard] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(true);
  const [toggling, setToggling] = React.useState(false);
  const [acceptingId, setAcceptingId] = React.useState<string | null>(null);

  const isOnline = Boolean(dashboard?.profile?.isOnline);
  useRiderTracking(isOnline);

  const loadDashboard = React.useCallback(async () => {
    try {
      const data = await ridersApi.getDashboard();
      setDashboard(data);
    } catch (err: any) {
      if (err?.statusCode === 404) {
        router.push("/livreur/onboarding");
      }
    } finally {
      setLoading(false);
    }
  }, [router]);

  React.useEffect(() => {
    if (authLoading) return;
    if (!isAuthenticated) {
      setLoading(false);
      return;
    }
    loadDashboard();
  }, [authLoading, isAuthenticated, loadDashboard]);

  // Réception temps réel des nouvelles demandes de livraison via Socket.IO
  React.useEffect(() => {
    if (!isAuthenticated) return;
    const socket = getRealtimeSocket();
    if (!socket) return;

    const onNewMission = (mission: any) => {
      toast.info(`Nouvelle course disponible : ${mission.trackingNumber} (${mission.pricing?.priceXOF} FCFA)`);
      loadDashboard();
    };

    const onMissionTaken = () => {
      loadDashboard();
    };

    socket.on("mission:new", onNewMission);
    socket.on("mission:taken", onMissionTaken);

    return () => {
      socket.off("mission:new", onNewMission);
      socket.off("mission:taken", onMissionTaken);
    };
  }, [isAuthenticated, loadDashboard]);

  const handleToggleOnline = async () => {
    if (!dashboard) return;
    setToggling(true);
    try {
      const next = !isOnline;
      await ridersApi.updateAvailability({ isOnline: next });
      toast.success(next ? "Vous êtes maintenant EN LIGNE 🏍️" : "Vous êtes passé HORS LIGNE");
      await loadDashboard();
    } catch (err: any) {
      toast.error(err?.message || "Impossible de modifier votre disponibilité.");
    } finally {
      setToggling(false);
    }
  };

  const handleAcceptMission = async (orderId: string) => {
    setAcceptingId(orderId);
    try {
      await ridersApi.acceptMission(orderId);
      toast.success("Mission acceptée ! En route vers le point d’enlèvement.");
      router.push(`/livreur/missions/${orderId}`);
    } catch (err: any) {
      toast.error(err?.message || "Impossible d’accepter cette course.");
      loadDashboard();
    } finally {
      setAcceptingId(null);
    }
  };

  if (!authLoading && !isAuthenticated) {
    return (
      <div className="container max-w-lg mx-auto px-4 py-12 text-center">
        <div className="bg-white rounded-3xl p-8 border border-[#E8DEC9] shadow-sm space-y-4">
          <Bike className="w-12 h-12 text-[#DE5E06] mx-auto" />
          <h1 className="text-2xl font-black text-[#1C1814]">Espace Livreur Pro</h1>
          <p className="text-xs text-[#5C5343]">
            Connectez-vous à votre compte coursier pour recevoir les demandes de livraison en direct, gérer vos prestations et suivre vos gains.
          </p>
          <div className="space-y-2 pt-2">
            <Link href="/connexion" className="block">
              <Button fullWidth size="lg">
                Se connecter (Livreur)
              </Button>
            </Link>
            <Link href="/inscription" className="block">
              <Button fullWidth variant="ghost">
                Devenir Livreur Pro FindLiv
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="container max-w-3xl mx-auto px-4 py-12 text-center text-xs font-bold text-[#5C5343]">
        Chargement de votre Espace Livreur Pro...
      </div>
    );
  }

  if (!dashboard) {
    return (
      <div className="container max-w-lg mx-auto px-4 py-12 text-center">
        <div className="bg-white rounded-3xl p-8 border border-[#E8DEC9] shadow-sm space-y-4">
          <h2 className="text-lg font-black text-[#1C1814]">
            Activez votre profil Livreur Pro
          </h2>
          <p className="text-xs text-[#5C5343]">
            Complétez les informations de votre engin pour commencer à recevoir des courses.
          </p>
          <Link href="/livreur/onboarding">
            <Button fullWidth>Compléter mon profil coursier</Button>
          </Link>
        </div>
      </div>
    );
  }

  const { profile, metrics, activeMission, availableMissions } = dashboard;

  return (
    <div className="container max-w-3xl mx-auto px-4 py-6">
      {/* Availability toggle card */}
      <div className="bg-white rounded-3xl p-6 border border-[#E8DEC9] shadow-sm mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-[#DE5E06] uppercase tracking-wider">
            Statut du coursier ({profile.verificationStatus})
          </span>
          <h1 className="text-xl sm:text-2xl font-black text-[#1C1814] mt-0.5">
            Bonjour {profile.name || user?.name} 🏍️
          </h1>
          <p className="text-xs text-[#5C5343]">
            {profile.vehicleModel || profile.vehicleType} • {profile.plateNumber || "Sans plaque"} • Note ⭐{" "}
            {profile.rating}
          </p>
        </div>

        <button
          onClick={handleToggleOnline}
          disabled={toggling}
          className={`flex items-center gap-2.5 px-4 py-2.5 rounded-2xl font-bold text-xs cursor-pointer transition-all ${
            isOnline
              ? "bg-[#E4F4EA] text-[#2E8B57] border border-[#A3D9B5]"
              : "bg-[#FDE8E8] text-[#D64545] border border-[#F8B4B4]"
          }`}
        >
          <Power className="w-4 h-4" />
          <span>{isOnline ? "DISPONIBLE (EN LIGNE)" : "HORS LIGNE"}</span>
        </button>
      </div>

      {/* Daily quick metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
        <div className="bg-white rounded-2xl p-4 border border-[#E8DEC9] shadow-sm">
          <span className="text-[11px] font-bold text-[#7D725E] block">Gains nets du jour</span>
          <span className="text-xl font-black text-[#1C1814] block mt-1">
            {formatXOF(metrics.todayEarningsXOF)}
          </span>
          <span className="text-[10px] text-[#2E8B57] font-semibold flex items-center gap-1 mt-0.5">
            <TrendingUp className="w-3 h-3" /> {metrics.todayDeliveriesCount} course(s) aujourd&apos;hui
          </span>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-[#E8DEC9] shadow-sm">
          <span className="text-[11px] font-bold text-[#7D725E] block">Espèces à reverser</span>
          <span className="text-xl font-black text-[#DE5E06] block mt-1">
            {formatXOF(metrics.cashOnHandXOF)}
          </span>
          <Link href="/livreur/gains" className="text-[10px] font-bold text-[#DE5E06] hover:underline">
            Gérer le portefeuille ➔
          </Link>
        </div>

        <div className="col-span-2 sm:col-span-1 bg-white rounded-2xl p-4 border border-[#E8DEC9] shadow-sm">
          <span className="text-[11px] font-bold text-[#7D725E] block">Taux d&apos;acceptation</span>
          <span className="text-xl font-black text-[#2E8B57] block mt-1">
            {profile.acceptanceRatePct} %
          </span>
          <span className="text-[10px] text-[#7D725E]">
            {profile.completedDeliveries} livraisons réussies
          </span>
        </div>
      </div>

      {/* Active mission alert */}
      {activeMission ? (
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-extrabold text-[#1C1814] flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#FA7410] animate-ping" />
              <span>Mission en cours d&apos;exécution</span>
            </h2>
            <Badge variant="warning">{activeMission.status}</Badge>
          </div>

          <div className="bg-white rounded-3xl p-6 border-2 border-[#FA7410] shadow-md space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-black text-[#DE5E06]">
                  {activeMission.trackingNumber}
                </span>
                <h3 className="font-extrabold text-base text-[#1C1814]">
                  {activeMission.packageDetails.title}
                </h3>
              </div>
              <div className="text-right">
                <span className="text-lg font-black text-[#1C1814] block">
                  {formatXOF(activeMission.pricing.priceXOF)}
                </span>
                <span className="text-[10px] font-bold text-[#2E8B57]">
                  Gain net : {formatXOF(activeMission.pricing.riderEarningsXOF || activeMission.pricing.priceXOF)}
                </span>
              </div>
            </div>

            <div className="space-y-3 text-xs bg-[#FBF5E8] p-4 rounded-2xl border border-[#E8DEC9]">
              <div>
                <span className="font-extrabold text-[#DE5E06] block">
                  1. Enlèvement (A) :
                </span>
                <p className="font-bold text-[#1C1814]">
                  {activeMission.pickup.commune} — {activeMission.pickup.address}
                </p>
                {activeMission.pickup.landmark && (
                  <p className="text-[#5C5343]">Repère : {activeMission.pickup.landmark}</p>
                )}
                <p className="text-[#7D725E] mt-0.5">
                  Contact : {activeMission.pickup.contactName} ({activeMission.pickup.contactPhone})
                </p>
              </div>

              <div className="h-px bg-[#E8DEC9]" />

              <div>
                <span className="font-extrabold text-[#2E8B57] block">
                  2. Destination (B) :
                </span>
                <p className="font-bold text-[#1C1814]">
                  {activeMission.dropoff.commune} — {activeMission.dropoff.address}
                </p>
                {activeMission.dropoff.landmark && (
                  <p className="text-[#5C5343]">Repère : {activeMission.dropoff.landmark}</p>
                )}
                <p className="text-[#7D725E] mt-0.5">
                  Destinataire : {activeMission.dropoff.contactName} ({activeMission.dropoff.contactPhone})
                </p>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <Link href={`/livreur/missions/${activeMission.id}`} className="flex-1">
                <Button fullWidth size="lg" className="gap-2">
                  <Navigation className="w-5 h-5" />
                  <span>Gérer l&apos;avancement & valider la remise</span>
                </Button>
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-3xl p-8 border border-[#E8DEC9] text-center mb-6">
          <Bike className="w-12 h-12 text-[#7D725E] mx-auto mb-2 opacity-40" />
          <h3 className="font-extrabold text-base text-[#1C1814]">
            {isOnline ? "En écoute des nouvelles courses en direct..." : "Passez EN LIGNE pour recevoir des courses"}
          </h3>
          <p className="text-xs text-[#5C5343] mt-1">
            Les commandes clients apparaissent instantanément ci-dessous.
          </p>
        </div>
      )}

      {/* Available missions list */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-extrabold text-[#1C1814]">
            Demandes de livraison disponibles ({availableMissions?.length || 0})
          </h2>
          <Link href="/livreur/missions" className="text-xs font-bold text-[#DE5E06] hover:underline">
            Voir tout
          </Link>
        </div>

        {!availableMissions || availableMissions.length === 0 ? (
          <div className="bg-white rounded-2xl p-6 border border-[#E8DEC9] text-center text-xs text-[#5C5343]">
            Aucune demande en attente pour l&apos;instant.
          </div>
        ) : (
          <div className="space-y-3">
            {availableMissions.map((m: any) => (
              <div
                key={m.id}
                className="bg-white rounded-2xl p-5 border border-[#E8DEC9] flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant={m.packageDetails?.urgent ? "warning" : "default"}>
                      {m.category}
                    </Badge>
                    <span className="text-xs font-bold text-[#1C1814]">{m.trackingNumber}</span>
                    <span className="text-xs text-[#7D725E]">• ~{m.pricing?.distanceKm} km</span>
                  </div>
                  <p className="text-xs font-bold text-[#1C1814]">
                    {m.pickup.commune} ➔ {m.dropoff.commune}
                  </p>
                  <p className="text-[11px] text-[#5C5343]">
                    {m.packageDetails?.title} • Paiement {m.payment?.method || "CASH"}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-base font-black text-[#DE5E06]">
                    {formatXOF(m.pricing?.priceXOF || 0)}
                  </span>
                  <Button
                    size="sm"
                    disabled={acceptingId === m.id}
                    onClick={() => handleAcceptMission(m.id)}
                    className="px-4"
                  >
                    {acceptingId === m.id ? "Prise..." : "Accepter"}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
