"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Badge } from "../../../components/ui/badge";
import { Button } from "../../../components/ui/button";
import { ridersApi } from "../../../lib/api/client";
import { formatXOF } from "../../../lib/utils/format-xof";
import { Order } from "../../../types/order";

export default function RiderMissionsPage() {
  const router = useRouter();
  const [tab, setTab] = React.useState<"AVAILABLE" | "ACTIVE">("AVAILABLE");
  const [available, setAvailable] = React.useState<Order[]>([]);
  const [active, setActive] = React.useState<Order[]>([]);
  const [loading, setLoading] = React.useState(true);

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
    try {
      await ridersApi.acceptMission(orderId);
      toast.success("Course acceptée !");
      router.push(`/livreur/missions/${orderId}`);
    } catch (err: any) {
      toast.error(err?.message || "Impossible d’accepter cette course.");
      loadMissions();
    }
  };

  const list = tab === "AVAILABLE" ? available : active;

  return (
    <div className="container max-w-3xl mx-auto px-4 py-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl font-black text-[#1C1814]">Toutes les missions</h1>
          <p className="text-xs text-[#5C5343]">
            Demandes de livraison disponibles autour de vous et missions en cours.
          </p>
        </div>

        <div className="inline-flex p-1 bg-white border border-[#E8DEC9] rounded-xl text-xs font-bold">
          <button
            onClick={() => setTab("AVAILABLE")}
            className={`px-3 py-1.5 rounded-lg cursor-pointer ${
              tab === "AVAILABLE" ? "bg-[#FA7410] text-[#1C1814]" : "text-[#5C5343]"
            }`}
          >
            Disponibles ({available.length})
          </button>
          <button
            onClick={() => setTab("ACTIVE")}
            className={`px-3 py-1.5 rounded-lg cursor-pointer ${
              tab === "ACTIVE" ? "bg-[#FA7410] text-[#1C1814]" : "text-[#5C5343]"
            }`}
          >
            En cours ({active.length})
          </button>
        </div>
      </div>

      {loading ? (
        <div className="bg-white rounded-2xl p-8 border border-[#E8DEC9] text-center text-xs text-[#5C5343]">
          Chargement des missions...
        </div>
      ) : list.length === 0 ? (
        <div className="bg-white rounded-2xl p-8 border border-[#E8DEC9] text-center text-xs text-[#5C5343]">
          Aucune mission dans cet onglet pour le moment.
        </div>
      ) : (
        <div className="space-y-4">
          {list.map((mission) => (
            <div
              key={mission.id}
              className="bg-white rounded-2xl p-5 border border-[#E8DEC9] shadow-sm space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-sm text-[#DE5E06]">
                    {mission.trackingNumber}
                  </span>
                  <Badge variant="default">{mission.category}</Badge>
                </div>
                <span className="font-black text-[#1C1814]">
                  {formatXOF(mission.pricing.priceXOF)}
                </span>
              </div>

              <p className="text-xs font-bold text-[#1C1814]">
                {mission.packageDetails.title}
              </p>

              <div className="text-xs text-[#5C5343] space-y-1">
                <div>
                  <strong>A :</strong> {mission.pickup.commune} ({mission.pickup.address})
                </div>
                <div>
                  <strong>B :</strong> {mission.dropoff.commune} ({mission.dropoff.address})
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-[#E8DEC9]/60">
                {tab === "AVAILABLE" ? (
                  <Button size="sm" onClick={() => handleAccept(mission.id)}>
                    Accepter la course
                  </Button>
                ) : (
                  <Link href={`/livreur/missions/${mission.id}`}>
                    <Button size="sm">Ouvrir la mission</Button>
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
