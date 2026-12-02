"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { ORDER_STATUS_CONFIG, OrderStatus } from "../../config/order-status";
import { useAuth } from "../../context/auth-context";
import { useRiderTracking } from "../../hooks/use-rider-tracking";
import { useWakeLock } from "../../hooks/use-wake-lock";
import { ridersApi } from "../../lib/api/client";
import { getRealtimeSocket } from "../../lib/realtime/channels";
import { formatXOF } from "../../lib/utils/format-xof";
import { Bike, Navigation, Power, Phone, ArrowRight } from "lucide-react";

const KYC_LABELS: Record<string, string> = {
  VERIFIED: "Vérifié",
  PENDING: "En vérification",
  SUSPENDED: "Suspendu",
  REJECTED: "Refusé",
};

function playNewMissionAlert() {
  try {
    if (typeof navigator !== "undefined" && "vibrate" in navigator) {
      navigator.vibrate([220, 100, 220]);
    }
    const AudioCtx =
      typeof window !== "undefined"
        ? window.AudioContext || (window as any).webkitAudioContext
        : null;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    [880, 1174.66].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + i * 0.14);
      gain.gain.setValueAtTime(0.18, now + i * 0.14);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.14 + 0.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.14);
      osc.stop(now + i * 0.14 + 0.22);
    });
  } catch {
    // Ignore audio restrictions before first user interaction
  }
}

export default function LivreurDashboardPage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();

  const [dashboard, setDashboard] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(true);
  const [toggling, setToggling] = React.useState(false);
  const [acceptingId, setAcceptingId] = React.useState<string | null>(null);

  const isOnline = Boolean(dashboard?.profile?.isOnline);
  useRiderTracking(isOnline);
  useWakeLock(isOnline);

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

  // Réception temps réel des nouvelles demandes via Socket.IO
  React.useEffect(() => {
    if (!isAuthenticated) return;
    const socket = getRealtimeSocket();
    if (!socket) return;

    const onNewMission = (mission: any) => {
      playNewMissionAlert();
      toast.info(
        `Nouvelle course : ${mission.trackingNumber} (${formatXOF(
          mission.pricing?.priceXOF || 0
        )})`
      );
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
      toast.success(next ? "Vous êtes maintenant en ligne" : "Vous êtes passé hors ligne");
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
      toast.success("Course acceptée ! En route vers le point A.");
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
      <div className="container max-w-md mx-auto px-4 py-10">
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E8DEC9] text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-[#E52E2D]/10 text-[#E52E2D] flex items-center justify-center mx-auto">
            <Bike className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h1 className="text-xl sm:text-2xl font-black text-[#121115]">
              Espace Livreur Sika
            </h1>
            <p className="text-xs sm:text-sm text-[#4A463D]">
              Connectez-vous pour passer en ligne, accepter les courses à Daloa et suivre vos gains.
            </p>
          </div>
          <div className="space-y-2.5 pt-2">
            <Link href="/connexion" className="block">
              <Button fullWidth size="md">
                Se connecter
              </Button>
            </Link>
            <Link href="/inscription?role=RIDER" className="block">
              <Button fullWidth size="md" variant="outline">
                Devenir livreur à Daloa
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="container max-w-3xl mx-auto px-4 py-12 text-center text-xs font-bold text-[#7A7468]">
        Chargement de votre espace livreur...
      </div>
    );
  }

  if (!dashboard) {
    return (
      <div className="container max-w-md mx-auto px-4 py-10 text-center">
        <div className="bg-white rounded-2xl p-6 border border-[#E8DEC9] space-y-4">
          <h2 className="text-lg font-black text-[#121115]">
            Complétez votre profil livreur
          </h2>
          <p className="text-xs text-[#4A463D]">
            Renseignez votre moto et votre zone à Daloa pour recevoir des courses.
          </p>
          <Link href="/livreur/onboarding" className="block">
            <Button fullWidth>Configurer mon profil</Button>
          </Link>
        </div>
      </div>
    );
  }

  const { profile, metrics, activeMission, availableMissions } = dashboard;
  const activeStatusLabel = activeMission
    ? ORDER_STATUS_CONFIG[activeMission.status as OrderStatus]?.label || activeMission.status
    : "";

  return (
    <div className="container max-w-3xl mx-auto px-4 py-5 sm:py-8 space-y-5">
      {/* 1. En-tête livreur & bouton En ligne / Hors ligne */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E8DEC9] flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-lg sm:text-xl font-black text-[#121115]">
              {profile.name || user?.name || "Livreur Sika"}
            </h1>
            <Badge
              variant={profile.verificationStatus === "VERIFIED" ? "success" : "warning"}
            >
              {KYC_LABELS[profile.verificationStatus] || profile.verificationStatus}
            </Badge>
          </div>
          <p className="text-xs text-[#7A7468] mt-0.5">
            {profile.vehicleModel || profile.vehicleType}
            {profile.plateNumber ? ` • ${profile.plateNumber}` : ""} • ⭐ {profile.rating}
          </p>
        </div>

        <button
          type="button"
          onClick={handleToggleOnline}
          disabled={toggling}
          className={`w-full sm:w-auto h-11 px-4 rounded-xl font-extrabold text-xs flex items-center justify-center gap-2 cursor-pointer transition-colors ${
            isOnline
              ? "bg-emerald-600 hover:bg-emerald-700 text-white"
              : "bg-[#121115] hover:bg-neutral-800 text-white"
          }`}
        >
          <Power className="w-4 h-4" />
          <span>{isOnline ? "En ligne • Prêt à livrer" : "Passer en ligne"}</span>
        </button>
      </div>

      {/* 2. Résumé compact des compteurs (3 colonnes même sur mobile) */}
      <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
        <div className="bg-white rounded-2xl p-3.5 sm:p-4 border border-[#E8DEC9]">
          <span className="text-[10px] sm:text-xs font-semibold text-[#7A7468] block">
            Gains du jour
          </span>
          <span className="text-sm sm:text-xl font-black text-[#121115] block mt-0.5">
            {formatXOF(metrics.todayEarningsXOF || 0)}
          </span>
          <span className="text-[10px] text-emerald-700 font-bold block mt-0.5">
            {metrics.todayDeliveriesCount || 0} course(s)
          </span>
        </div>

        <Link
          href="/livreur/gains"
          className="bg-white rounded-2xl p-3.5 sm:p-4 border border-[#E8DEC9] hover:border-[#E52E2D] transition-colors block"
        >
          <span className="text-[10px] sm:text-xs font-semibold text-[#7A7468] block">
            Cash à reverser
          </span>
          <span className="text-sm sm:text-xl font-black text-[#E52E2D] block mt-0.5">
            {formatXOF(metrics.cashOnHandXOF || 0)}
          </span>
          <span className="text-[10px] text-[#7A7468] font-semibold block mt-0.5">
            Portefeuille →
          </span>
        </Link>

        <div className="bg-white rounded-2xl p-3.5 sm:p-4 border border-[#E8DEC9]">
          <span className="text-[10px] sm:text-xs font-semibold text-[#7A7468] block">
            Total livrées
          </span>
          <span className="text-sm sm:text-xl font-black text-[#121115] block mt-0.5">
            {profile.completedDeliveries || 0}
          </span>
          <span className="text-[10px] text-[#7A7468] font-semibold block mt-0.5">
            {profile.acceptanceRatePct ?? 100}% accept.
          </span>
        </div>
      </div>

      {/* 3. Mission en cours (prioritaire) */}
      {activeMission && (
        <div className="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#E52E2D] shadow-sm space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E52E2D] animate-pulse" />
              <span className="text-xs font-black text-[#E52E2D] uppercase">
                Course en cours • {activeMission.trackingNumber}
              </span>
            </div>
            <Badge variant="warning">{activeStatusLabel}</Badge>
          </div>

          <div className="flex items-baseline justify-between gap-2">
            <h3 className="font-extrabold text-sm sm:text-base text-[#121115]">
              {activeMission.packageDetails.title}
            </h3>
            <span className="text-base sm:text-lg font-black text-[#121115] shrink-0">
              {formatXOF(activeMission.pricing.priceXOF)}
            </span>
          </div>

          <div className="space-y-2.5 text-xs bg-[#FAF7F2] p-3.5 rounded-xl border border-[#E8DEC9]">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="font-black text-[#E52E2D]">A • </span>
                <span className="font-bold text-[#121115]">
                  {activeMission.pickup.commune}
                </span>
                <p className="text-[#4A463D] mt-0.5">{activeMission.pickup.address}</p>
              </div>
              {activeMission.pickup.contactPhone && (
                <a
                  href={`tel:${activeMission.pickup.contactPhone}`}
                  className="w-8 h-8 rounded-lg bg-white border border-[#E8DEC9] flex items-center justify-center text-[#121115] shrink-0"
                  title="Appeler départ"
                >
                  <Phone className="w-3.5 h-3.5 text-[#E52E2D]" />
                </a>
              )}
            </div>

            <div className="h-px bg-[#E8DEC9]" />

            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="font-black text-emerald-700">B • </span>
                <span className="font-bold text-[#121115]">
                  {activeMission.dropoff.commune}
                </span>
                <p className="text-[#4A463D] mt-0.5">{activeMission.dropoff.address}</p>
              </div>
              {activeMission.dropoff.contactPhone && (
                <a
                  href={`tel:${activeMission.dropoff.contactPhone}`}
                  className="w-8 h-8 rounded-lg bg-white border border-[#E8DEC9] flex items-center justify-center text-[#121115] shrink-0"
                  title="Appeler destinataire"
                >
                  <Phone className="w-3.5 h-3.5 text-emerald-600" />
                </a>
              )}
            </div>
          </div>

          <Link href={`/livreur/missions/${activeMission.id}`} className="block">
            <button
              type="button"
              className="liquid-red-button w-full h-11 rounded-xl text-white font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <Navigation className="w-4 h-4" />
              <span>Ouvrir la mission & valider le code</span>
            </button>
          </Link>
        </div>
      )}

      {/* 4. Demandes disponibles */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm sm:text-base font-extrabold text-[#121115]">
            Courses disponibles ({availableMissions?.length || 0})
          </h2>
          <Link
            href="/livreur/missions"
            className="text-xs font-bold text-[#E52E2D] hover:underline inline-flex items-center gap-1"
          >
            <span>Tout voir</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {!availableMissions || availableMissions.length === 0 ? (
          <div className="bg-white rounded-2xl p-6 border border-[#E8DEC9] text-center space-y-1">
            <p className="text-xs font-bold text-[#121115]">
              {isOnline
                ? "Aucune course en attente pour l'instant"
                : "Vous êtes hors ligne"}
            </p>
            <p className="text-xs text-[#7A7468]">
              {isOnline
                ? "Les nouvelles demandes s'afficheront ici automatiquement."
                : "Activez le bouton « Passer en ligne » pour recevoir des courses."}
            </p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {availableMissions.map((m: any) => (
              <div
                key={m.id}
                className="bg-white rounded-2xl p-4 border border-[#E8DEC9] flex flex-col sm:flex-row sm:items-center justify-between gap-3.5"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black text-[#E52E2D]">
                      {m.trackingNumber}
                    </span>
                    <span className="text-[11px] text-[#7A7468]">
                      • {m.pricing?.distanceKm} km • {m.payment?.method || "CASH"}
                    </span>
                    {m.packageDetails?.urgent && (
                      <Badge variant="danger">Prioritaire</Badge>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm font-extrabold text-[#121115]">
                    {m.pickup.commune} → {m.dropoff.commune}
                  </p>
                  <p className="text-xs text-[#4A463D]">{m.packageDetails?.title}</p>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#E8DEC9]/60">
                  <span className="text-base font-black text-[#121115]">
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
