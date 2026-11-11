"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { MOCK_ORDERS } from "../../data/mock-orders";
import { formatXOF } from "../../lib/utils/format-xof";
import {
  Bike,
  CheckCircle,
  Navigation,
  Phone,
  Power,
  ChevronRight,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

export default function LivreurDashboardPage() {
  const [isOnline, setIsOnline] = React.useState(true);

  // Active mission for this driver
  const activeMission = MOCK_ORDERS.find(
    (o) => o.rider?.id === "rid-1" && o.status !== "DELIVERED"
  );

  return (
    <div className="container max-w-3xl mx-auto px-4 py-6">
      {/* Availability toggle card */}
      <div className="bg-white rounded-3xl p-6 border border-[#E8DEC9] shadow-sm mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-[#DE5E06] uppercase tracking-wider">
            Statut du coursier
          </span>
          <h1 className="text-xl sm:text-2xl font-black text-[#1C1814] mt-0.5">
            Bonjour Ibrahim 🏍️
          </h1>
          <p className="text-xs text-[#5C5343]">
            Moto Haojue • 8472 HF 01 • Note ⭐ 4.9
          </p>
        </div>

        <button
          onClick={() => setIsOnline(!isOnline)}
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
          <span className="text-[11px] font-bold text-[#7D725E] block">Gains du jour</span>
          <span className="text-xl font-black text-[#1C1814] block mt-1">
            {formatXOF(14500)}
          </span>
          <span className="text-[10px] text-[#2E8B57] font-semibold flex items-center gap-1 mt-0.5">
            <TrendingUp className="w-3 h-3" /> +6 courses
          </span>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-[#E8DEC9] shadow-sm">
          <span className="text-[11px] font-bold text-[#7D725E] block">Espèces encaissées</span>
          <span className="text-xl font-black text-[#DE5E06] block mt-1">
            {formatXOF(12000)}
          </span>
          <span className="text-[10px] text-[#7D725E]">À reverser en fin de semaine</span>
        </div>

        <div className="col-span-2 sm:col-span-1 bg-white rounded-2xl p-4 border border-[#E8DEC9] shadow-sm">
          <span className="text-[11px] font-bold text-[#7D725E] block">Taux d&apos;acceptation</span>
          <span className="text-xl font-black text-[#2E8B57] block mt-1">
            98 %
          </span>
          <span className="text-[10px] text-[#7D725E]">Livreur Élite Abidjan</span>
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
            <Badge variant="warning">En cours</Badge>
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
              <span className="text-lg font-black text-[#1C1814]">
                {formatXOF(activeMission.pricing.priceXOF)}
              </span>
            </div>

            <div className="space-y-3 text-xs bg-[#FBF5E8] p-4 rounded-2xl border border-[#E8DEC9]">
              <div>
                <span className="font-extrabold text-[#DE5E06] block">
                  1. Enlèvement (A) :
                </span>
                <p className="font-bold text-[#1C1814]">
                  {activeMission.pickup.commune} — {activeMission.pickup.address}
                </p>
                <p className="text-[#5C5343]">
                  Repère : {activeMission.pickup.landmark}
                </p>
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
                <p className="text-[#5C5343]">
                  Repère : {activeMission.dropoff.landmark}
                </p>
                <p className="text-[#7D725E] mt-0.5">
                  Destinataire : {activeMission.dropoff.contactName} ({activeMission.dropoff.contactPhone})
                </p>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <Link href={`/livreur/missions/${activeMission.id}`} className="flex-1">
                <Button fullWidth size="lg" className="gap-2">
                  <Navigation className="w-5 h-5" />
                  <span>Gérer et valider la remise</span>
                </Button>
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-3xl p-8 border border-[#E8DEC9] text-center mb-6">
          <Bike className="w-12 h-12 text-[#7D725E] mx-auto mb-2 opacity-40" />
          <h3 className="font-extrabold text-base text-[#1C1814]">
            Prêt pour de nouvelles courses
          </h3>
          <p className="text-xs text-[#5C5343] mt-1">
            Les missions aux alentours de Cocody et Marcory s&apos;afficheront ici automatiquement.
          </p>
        </div>
      )}

      {/* Available missions list */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-extrabold text-[#1C1814]">
            Missions disponibles à proximité
          </h2>
          <span className="text-xs font-bold text-[#DE5E06]">Abidjan</span>
        </div>

        <div className="space-y-3">
          <div className="bg-white rounded-2xl p-5 border border-[#E8DEC9] flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Badge variant="default">Plat chaud</Badge>
                <span className="text-xs font-bold text-[#1C1814]">FLV-5520</span>
                <span className="text-xs text-[#7D725E]">• ~6 km</span>
              </div>
              <p className="text-xs font-bold text-[#1C1814]">
                Treichville (Avenue 8) ➔ Plateau (Cité Administrative)
              </p>
              <p className="text-[11px] text-[#5C5343]">
                Paiement Cash au destinataire • Prise en charge immédiate
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-base font-black text-[#DE5E06]">
                2 000 FCFA
              </span>
              <Button size="sm" className="px-4">
                Accepter
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

