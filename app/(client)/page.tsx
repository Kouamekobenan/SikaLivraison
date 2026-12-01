"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { ORDER_STATUS_CONFIG } from "../../config/order-status";
import { useAuth } from "../../context/auth-context";
import { ordersApi } from "../../lib/api/client";
import { Order } from "../../types/order";
import { PlusCircle, Clock, ChevronRight, ShieldCheck } from "lucide-react";

export default function ClientDashboardPage() {
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  const [activeOrders, setActiveOrders] = React.useState<Order[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    if (authLoading) return;
    if (!isAuthenticated) {
      setActiveOrders([]);
      setLoading(false);
      return;
    }

    ordersApi
      .listMy("ACTIVE")
      .then((res) => setActiveOrders(res.items || []))
      .catch(() => setActiveOrders([]))
      .finally(() => setLoading(false));
  }, [authLoading, isAuthenticated]);

  return (
    <div className="container max-w-4xl mx-auto px-4 py-6">
      {/* Welcome banner */}
      <div className="bg-white rounded-3xl p-6 border border-[#E8DEC9] shadow-sm mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-[#E52E2D] uppercase tracking-wider">
            Espace Client Sika Livraison
          </span>
          <h1 className="text-2xl font-extrabold text-[#1C1814] mt-1">
            Bonjour {user?.name ? `${user.name} ` : ""}👋
          </h1>
          <p className="text-sm text-[#5C5343]">
            Besoin d&apos;envoyer ou de faire récupérer un colis à Daloa aujourd&apos;hui ?
          </p>
        </div>
        <Link href="/commander">
          <Button size="md" className="gap-2">
            <PlusCircle className="w-5 h-5" />
            <span>Nouvelle livraison</span>
          </Button>
        </Link>
      </div>

      {/* Active deliveries section */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-extrabold text-[#1C1814] flex items-center gap-2">
            <span>Livraisons en cours</span>
            {activeOrders.length > 0 && (
              <span className="w-6 h-6 rounded-full bg-[#E52E2D] text-white text-xs font-extrabold flex items-center justify-center">
                {activeOrders.length}
              </span>
            )}
          </h2>
          <Link href="/historique" className="text-xs font-bold text-[#E52E2D] hover:underline">
            Voir l&apos;historique
          </Link>
        </div>

        {loading ? (
          <div className="bg-white rounded-2xl p-8 border border-[#E8DEC9] text-center text-xs text-[#5C5343]">
            Chargement de vos courses en cours...
          </div>
        ) : activeOrders.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 border border-[#E8DEC9] text-center">
            <Clock className="w-10 h-10 text-[#7D725E] mx-auto mb-2 opacity-50" />
            <p className="text-sm font-semibold text-[#1C1814]">Aucune livraison en cours</p>
            <p className="text-xs text-[#5C5343] mt-1 mb-4">
              Passez une commande express en quelques clics
            </p>
            <Link href="/commander">
              <Button size="sm">Commander</Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {activeOrders.map((order) => {
              const statusMeta =
                ORDER_STATUS_CONFIG[order.status] || ORDER_STATUS_CONFIG.PENDING;
              return (
                <Link
                  key={order.id}
                  href={`/suivi/${order.trackingNumber}`}
                  className="block bg-white rounded-2xl p-5 border border-[#E8DEC9] hover:border-[#E52E2D] transition-all shadow-sm group"
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-sm text-[#1C1814]">
                        {order.trackingNumber}
                      </span>
                      <span className="text-xs text-[#7D725E]">
                        • {order.packageDetails.title}
                      </span>
                    </div>
                    <Badge
                      variant={
                        order.status === "DELIVERY_IN_PROGRESS" ? "warning" : "info"
                      }
                    >
                      {statusMeta.label}
                    </Badge>
                  </div>

                  {/* Route points */}
                  <div className="space-y-2 text-xs py-2 border-y border-[#E8DEC9]/50">
                    <div className="flex items-start gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#E52E2D] mt-1 shrink-0" />
                      <div>
                        <span className="font-semibold text-[#1C1814]">Enlèvement : </span>
                        <span className="text-[#5C5343]">
                          {order.pickup.commune} ({order.pickup.address})
                        </span>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#2E8B57] mt-1 shrink-0" />
                      <div>
                        <span className="font-semibold text-[#1C1814]">Destination : </span>
                        <span className="text-[#5C5343]">
                          {order.dropoff.commune} ({order.dropoff.address})
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 text-xs">
                    {order.deliveryCode ? (
                      <div className="flex items-center gap-1.5 font-bold text-[#E52E2D]">
                        <ShieldCheck className="w-4 h-4" />
                        <span>Code de remise : {order.deliveryCode}</span>
                      </div>
                    ) : (
                      <span />
                    )}
                    <div className="flex items-center gap-1 font-bold text-[#1C1814] group-hover:text-[#E52E2D]">
                      <span>Suivre en direct</span>
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
