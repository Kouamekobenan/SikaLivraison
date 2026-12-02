"use client";

import * as React from "react";
import { toast } from "sonner";
import { Badge } from "../ui/badge";
import { adminApi } from "../../lib/api/client";
import { getRealtimeSocket } from "../../lib/realtime/channels";
import {
  Copy,
  CheckCircle2,
  MessageCircle,
  Phone,
  Smartphone,
  RefreshCw,
} from "lucide-react";

export interface AdminOtpItem {
  id: string;
  phone: string;
  code: string | null;
  requesterName: string | null;
  requesterRole: "CLIENT" | "RIDER" | "ADMIN" | null;
  status: "PENDING" | "CONSUMED" | "EXPIRED";
  expiresAt: string;
  createdAt: string;
}

export function AdminOtpLivePanel({
  onlyActive = false,
}: {
  onlyActive?: boolean;
}) {
  const [items, setItems] = React.useState<AdminOtpItem[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [copiedId, setCopiedId] = React.useState<string | null>(null);

  const loadCodes = React.useCallback(async () => {
    try {
      const data = await adminApi.listOtpCodes(onlyActive);
      setItems(data || []);
    } catch {
      // ignore if not admin yet
    } finally {
      setLoading(false);
    }
  }, [onlyActive]);

  React.useEffect(() => {
    loadCodes();
  }, [loadCodes]);

  React.useEffect(() => {
    const socket = getRealtimeSocket();
    if (!socket) return;

    const handleChange = () => loadCodes();
    socket.on("admin:otp-requested", handleChange);
    socket.on("admin:otp-consumed", handleChange);

    return () => {
      socket.off("admin:otp-requested", handleChange);
      socket.off("admin:otp-consumed", handleChange);
    };
  }, [loadCodes]);

  const handleCopy = (id: string, code: string) => {
    navigator.clipboard?.writeText(code);
    setCopiedId(id);
    toast.success(`Code ${code} copié !`);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const buildWhatsAppLink = (item: AdminOtpItem) => {
    const digits = item.phone.replace(/\D/g, "");
    const greeting = item.requesterName ? `Bonjour ${item.requesterName}` : "Bonjour";
    const text = `${greeting}, voici votre code de connexion Sika Livraison : *${item.code}* (valable 10 minutes).`;
    return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
  };

  if (onlyActive && !loading && items.length === 0) {
    return null;
  }

  return (
    <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E52E2D]/40 shadow-xs space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-[#FEECEB] text-[#E52E2D] flex items-center justify-center shrink-0">
            <Smartphone className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="font-black text-sm sm:text-base text-[#121115] truncate">
                Codes OTP en direct
              </h2>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200 shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                Live
              </span>
            </div>
            <p className="text-xs text-[#7A7468]">
              Codes à transmettre en 1 clic sur WhatsApp ou par téléphone.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={loadCodes}
          className="w-9 h-9 rounded-xl bg-[#FAF7F2] border border-[#E8DEC9] text-[#4A463D] hover:text-[#121115] flex items-center justify-center cursor-pointer shrink-0"
          title="Actualiser"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {loading ? (
        <p className="text-xs text-[#7A7468]">Chargement des codes OTP...</p>
      ) : items.length === 0 ? (
        <p className="text-xs text-[#7A7468] bg-[#FAF7F2] p-4 rounded-xl border border-[#E8DEC9] text-center">
          Aucune demande de code OTP en attente pour le moment.
        </p>
      ) : (
        <div className="space-y-2.5">
          {items.map((item) => {
            const isPending = item.status === "PENDING" && Boolean(item.code);
            return (
              <div
                key={item.id}
                className={`p-3.5 sm:p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  isPending
                    ? "bg-[#FEECEB]/45 border-[#E52E2D]/30"
                    : "bg-[#FAF7F2] border-[#E8DEC9] opacity-75"
                }`}
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-black text-sm text-[#121115]">
                      {item.phone}
                    </span>
                    {item.requesterName && (
                      <span className="text-xs font-semibold text-[#4A463D]">
                        • {item.requesterName}
                      </span>
                    )}
                    {item.requesterRole && (
                      <Badge
                        variant={item.requesterRole === "RIDER" ? "warning" : "info"}
                      >
                        {item.requesterRole === "RIDER" ? "Livreur" : "Client"}
                      </Badge>
                    )}
                    <Badge
                      variant={
                        item.status === "CONSUMED"
                          ? "success"
                          : item.status === "PENDING"
                          ? "warning"
                          : "neutral"
                      }
                    >
                      {item.status === "CONSUMED"
                        ? "Connecté"
                        : item.status === "PENDING"
                        ? "À envoyer"
                        : "Expiré"}
                    </Badge>
                  </div>
                  <p className="text-[11px] text-[#7A7468]">
                    {new Date(item.createdAt).toLocaleTimeString("fr-CI", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}{" "}
                    • Expire à{" "}
                    {new Date(item.expiresAt).toLocaleTimeString("fr-CI", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>

                {isPending && item.code ? (
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="px-3.5 py-1.5 rounded-xl bg-white border border-[#E52E2D]/40 font-black text-lg tracking-[0.22em] text-[#121115]">
                      {item.code}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopy(item.id, item.code!)}
                      className="h-9 px-3 rounded-xl bg-white border border-[#E8DEC9] text-xs font-bold text-[#121115] hover:bg-[#FAF7F2] inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      {copiedId === item.id ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 text-[#E52E2D]" />
                      )}
                      <span>Copier</span>
                    </button>

                    <a
                      href={buildWhatsAppLink(item)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-9 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </a>

                    <a
                      href={`tel:${item.phone}`}
                      className="h-9 w-9 rounded-xl bg-[#121115] text-white inline-flex items-center justify-center"
                      title="Appeler"
                    >
                      <Phone className="w-3.5 h-3.5" />
                    </a>
                  </div>
                ) : (
                  <span className="text-xs font-semibold text-[#7A7468]">
                    {item.status === "CONSUMED" ? "Code validé" : "Code expiré"}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
