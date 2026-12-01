"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Badge } from "../../../components/ui/badge";
import { Button } from "../../../components/ui/button";
import { ORDER_STATUS_CONFIG } from "../../../config/order-status";
import { ridersApi } from "../../../lib/api/client";
import { formatXOF } from "../../../lib/utils/format-xof";
import { Order } from "../../../types/order";

export default function RiderMissionsPage() {
  const router = useRouter();
  const [tab, setTab] = React.useState<"AVAILABLE" | "ACTIVE">("AVAILABLE");
  const [available, setAvailable] = React.useState<Order[]>([]);
  const [active, setActive] = React.useState<Order[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [acceptingId, setAcceptingId] = React.useState<string | null>(null);

  const loadMissions = React.useCallback(async () => {
    setLoading(true);
    try {
      const [availRes, activeRes] = await Promise.all([
        ridersApi.listAvailableMissions(),
        ridersApi.listActiveMissions(),
      ]);
      setAvailable(availRes || []);
      setActive(activeRes || []);
    } catch {
      // ignore if unauthenticated
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    loadMissions();
  }, [loadMissions]);

  const handleAccept = async (orderId: string) => {
    setAcceptingId(orderId);
    try {
      await ridersApi.acceptMission(orderId);
      toast.success("Course acceptée !");
      router.push(`/livreur/missions/${orderId}`);
    } catch (err: any) {
      toast.error(err?.message || "Impossible d’accepter cette course.");
      loadMissions();
    } finally {
      setAcceptingId(null);
    }
  };

  const list = tab === "AVAILABLE" ? available : active;

  return (
    <div className="container max-w-3xl mx-auto px-4 py-5 sm:py-8 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-[#121115]">Missions</h1>
          <p className="text-xs text-[#7A7468]">
            Courses disponibles à Daloa et livraisons en cours.
          </p>
        </div>

        <div className="inline-flex p-1 bg-white border border-[#E8DEC9] rounded-xl text-xs font-bold self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setTab("AVAILABLE")}
            className={`px-3.5 py-1.5 rounded-lg cursor-pointer transition-colors ${
              tab === "AVAILABLE"
                ? "bg-[#E52E2D] text-white shadow-xs"
                : "text-[#4A463D] hover:text-[#121115]"
            }`}
          >
            Disponibles ({available.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("ACTIVE")}
            className={`px-3.5 py-1.5 rounded-lg cursor-pointer transition-colors ${
              tab === "ACTIVE"
                ? "bg-[#E52E2D] text-white shadow-xs"
                : "text-[#4A463D] hover:text-[#121115]"
            }`}
          >
            En cours ({active.length})
          </button>
        </div>
      </div>

      {loading ? (
        <div className="bg-white rounded-2xl p-8 border border-[#E8DEC9] text-center text-xs text-[#7A7468]">
          Chargement des missions...
        </div>
      ) : list.length === 0 ? (
        <div className="bg-white rounded-2xl p-8 border border-[#E8DEC9] text-center text-xs text-[#7A7468]">
          {tab === "AVAILABLE"
            ? "Aucune course disponible pour le moment."
            : "Vous n'avez aucune mission en cours."}
        </div>
      ) : (
        <div className="space-y-3">
          {list.map((mission) => {
            const statusLabel =
              ORDER_STATUS_CONFIG[mission.status]?.label || mission.status;
            return (
              <div
                key={mission.id}
                className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E8DEC9] space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-black text-xs sm:text-sm text-[#E52E2D]">
                      {mission.trackingNumber}
                    </span>
                    <Badge variant={tab === "ACTIVE" ? "warning" : "default"}>
                      {tab === "ACTIVE" ? statusLabel : mission.category}
                    </Badge>
                  </div>
                  <span className="font-black text-base text-[#121115]">
                    {formatXOF(mission.pricing.priceXOF)}
                  </span>
                </div>

                <p className="text-xs sm:text-sm font-extrabold text-[#121115]">
                  {mission.packageDetails.title}
                </p>

                <div className="text-xs text-[#4A463D] space-y-1.5 bg-[#FAF7F2] p-3 rounded-xl border border-[#E8DEC9]">
                  <div>
                    <strong className="text-[#E52E2D]">A :</strong>{" "}
                    {mission.pickup.commune} — {mission.pickup.address}
                  </div>
                  <div>
                    <strong className="text-emerald-700">B :</strong>{" "}
                    {mission.dropoff.commune} — {mission.dropoff.address}
                  </div>
                </div>

                <div className="flex justify-end pt-1">
                  {tab === "AVAILABLE" ? (
                    <Button
                      size="sm"
                      disabled={acceptingId === mission.id}
                      onClick={() => handleAccept(mission.id)}
                      className="w-full sm:w-auto"
                    >
                      {acceptingId === mission.id ? "Prise..." : "Accepter la course"}
                    </Button>
                  ) : (
                    <Link
                      href={`/livreur/missions/${mission.id}`}
                      className="w-full sm:w-auto"
                    >
                      <Button size="sm" fullWidth>
                        Ouvrir la mission
                      </Button>
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
