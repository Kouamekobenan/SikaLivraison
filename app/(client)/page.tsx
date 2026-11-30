"use client";

import Link from "next/link";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { MOCK_ORDERS } from "../../data/mock-orders";
import { ORDER_STATUS_CONFIG } from "../../config/order-status";
import { formatXOF } from "../../lib/utils/format-xof";
import { PlusCircle, Clock, ChevronRight, ShieldCheck } from "lucide-react";

export default function ClientDashboardPage() {
  const activeOrders = MOCK_ORDERS.filter((o) => o.status !== "DELIVERED" && o.status !== "CANCELLED");

  return (
    <div className="container max-w-4xl mx-auto px-4 py-8 sm:py-10">
      {/* Welcome banner */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8DEC9]/70 shadow-[0_1px_2px_rgba(28,24,20,0.04),0_8px_24px_-12px_rgba(28,24,20,0.08)] mb-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <span className="text-[11px] font-bold text-[#E52E2D] uppercase tracking-[0.14em]">
            Espace Client Sika Livraison
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1C1814] tracking-tight">
            Bonjour Kouamé 👋
          </h1>
          <p className="text-sm text-[#5C5343] leading-relaxed max-w-md">
            Besoin d&apos;envoyer ou de faire récupérer un colis aujourd&apos;hui ?
          </p>
        </div>
        <Link
          href="/commander"
          className="w-full sm:w-auto rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FA7410] focus-visible:ring-offset-2"
        >
          <Button size="md" className="gap-2 w-full sm:w-auto">
            <PlusCircle className="w-5 h-5" />
            <span>Nouvelle livraison</span>
          </Button>
        </Link>
      </section>

      {/* Active deliveries section */}
      <section className="mb-10">
        <div className="flex items-center justify-between mb-5 px-1">
          <h2 className="text-lg font-extrabold text-[#1C1814] tracking-tight flex items-center gap-2.5">
            <span>Livraisons en cours</span>
            {activeOrders.length > 0 && (
              <span className="min-w-6 h-6 px-1.5 rounded-full bg-[#FA7410] text-[#1C1814] text-xs font-extrabold flex items-center justify-center">
                {activeOrders.length}
              </span>
            )}
          </h2>
          <Link
            href="/historique"
            className="text-xs font-bold text-[#DE5E06] rounded-md px-1 py-0.5 hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FA7410]"
          >
            Voir l&apos;historique
          </Link>
        </div>

        {activeOrders.length === 0 ? (
          <div className="bg-white rounded-3xl px-6 py-12 border border-[#E8DEC9]/70 text-center shadow-[0_1px_2px_rgba(28,24,20,0.04)]">
            <Clock className="w-10 h-10 text-[#7D725E] mx-auto mb-3 opacity-40" strokeWidth={1.5} />
            <p className="text-sm font-semibold text-[#1C1814]">Aucune livraison en cours</p>
            <p className="text-xs text-[#5C5343] mt-1.5 mb-5">Passez une commande en quelques clics</p>
            <Link
              href="/commander"
              className="inline-block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FA7410] focus-visible:ring-offset-2"
            >
              <Button size="sm">Commander</Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {activeOrders.map((order) => {
              const statusMeta = ORDER_STATUS_CONFIG[order.status];
              return (
                <Link
                  key={order.id}
                  href={`/suivi/${order.trackingNumber}`}
                  className="group block bg-white rounded-3xl p-5 sm:p-6 border border-[#E8DEC9]/70 shadow-[0_1px_2px_rgba(28,24,20,0.04)] transition-all duration-200 hover:border-[#FA7410] hover:shadow-[0_8px_24px_-12px_rgba(28,24,20,0.12)] hover:-translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FA7410] focus-visible:ring-offset-2"
                >
                  {/* Header */}
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <div className="min-w-0">
                      <p className="font-extrabold text-sm text-[#1C1814] tracking-tight">
                        {order.trackingNumber}
                      </p>
                      <p className="text-xs text-[#7D725E] mt-0.5 truncate">
                        {order.packageDetails.title}
                      </p>
                    </div>
                    <Badge variant={order.status === "DELIVERY_IN_PROGRESS" ? "warning" : "info"}>
                      {statusMeta.label}
                    </Badge>
                  </div>

                  {/* Route points */}
                  <div className="relative space-y-4 text-xs">
                    <span
                      aria-hidden="true"
                      className="absolute left-[4.5px] top-2 bottom-2 w-px bg-[#E8DEC9]"
                    />
                    <div className="relative flex items-start gap-3">
                      <div className="relative z-10 w-2.5 h-2.5 rounded-full bg-[#FA7410] mt-[3px] shrink-0 ring-4 ring-white" />
                      <div className="min-w-0 leading-relaxed">
                        <span className="font-semibold text-[#1C1814]">Enlèvement : </span>
                        <span className="text-[#5C5343]">
                          {order.pickup.commune} ({order.pickup.address})
                        </span>
                      </div>
                    </div>
                    <div className="relative flex items-start gap-3">
                      <div className="relative z-10 w-2.5 h-2.5 rounded-full bg-[#2E8B57] mt-[3px] shrink-0 ring-4 ring-white" />
                      <div className="min-w-0 leading-relaxed">
                        <span className="font-semibold text-[#1C1814]">Destination : </span>
                        <span className="text-[#5C5343]">
                          {order.dropoff.commune} ({order.dropoff.address})
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between gap-3 mt-5 pt-4 border-t border-[#E8DEC9]/50 text-xs">
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FA7410]/10 px-3 py-1.5 font-bold text-[#DE5E06]">
                      <ShieldCheck className="w-4 h-4" />
                      <span>Code de remise : {order.deliveryCode}</span>
                    </div>
                    <div className="flex items-center gap-0.5 font-bold text-[#1C1814] transition-colors group-hover:text-[#DE5E06]">
                      <span>Suivre en direct</span>
                      <ChevronRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}