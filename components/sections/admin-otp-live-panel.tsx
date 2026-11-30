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

    const handleRequested = () => {
      loadCodes();
    };
    const handleConsumed = () => {
      loadCodes();
    };

    socket.on("admin:otp-requested", handleRequested);
    socket.on("admin:otp-consumed", handleConsumed);

    return () => {
      socket.off("admin:otp-requested", handleRequested);
      socket.off("admin:otp-consumed", handleConsumed);
    };
  }, [loadCodes]);

  const handleCopy = (id: string, code: string) => {
    navigator.clipboard?.writeText(code);
    setCopiedId(id);
    toast.success(`Code ${code} copié dans le presse-papiers !`);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const buildWhatsAppLink = (item: AdminOtpItem) => {
    const digits = item.phone.replace(/\D/g, "");
    const greeting = item.requesterName ? `Bonjour ${item.requesterName}` : "Bonjour";
    const text = `${greeting}, voici votre code de connexion FindLiv / Sika Livraison : *${item.code}* (valable 10 minutes).`;
    return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
  };

  if (onlyActive && !loading && items.length === 0) {
    return null;
  }

  return (
    <div className="bg-white rounded-3xl p-6 border-2 border-[#FA7410] shadow-md space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#FFF4EA] text-[#DE5E06] flex items-center justify-center">
            <Smartphone className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-black text-base text-[#1C1814]">
                Codes de connexion OTP en direct
              </h2>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                Live
              </span>
            </div>
            <p className="text-xs text-[#5C5343]">
              Transmettez le code à 4 chiffres en 1 clic sur WhatsApp ou par appel en attendant les clés API SMS.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={loadCodes}
          className="p-2 rounded-xl bg-[#FAF7F2] border border-[#E8DEC9] text-[#5C5343] hover:text-[#1C1814] cursor-pointer"
          title="Actualiser"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {loading ? (
        <p className="text-xs text-[#5C5343]">Chargement des codes OTP...</p>
      ) : items.length === 0 ? (
        <p className="text-xs text-[#7D725E] bg-[#FAF7F2] p-4 rounded-2xl border border-[#E8DEC9] text-center">
          Aucune demande de code SMS/OTP en attente pour le moment. Dès qu&apos;un client ou livreur saisira son numéro, le code s&apos;affichera instantanément ici.
        </p>
      ) : (
        <div className="space-y-3">
          {items.map((item) => {
            const isPending = item.status === "PENDING" && Boolean(item.code);
            return (
              <div
                key={item.id}
                className={`p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  isPending
                    ? "bg-[#FFF4EA] border-[#FFA865]"
                    : "bg-[#FAF7F2] border-[#E8DEC9] opacity-75"
                }`}
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-black text-sm text-[#1C1814]">
                      {item.phone}
                    </span>
                    {item.requesterName && (
                      <span className="text-xs font-bold text-[#5C5343]">
                        • {item.requesterName}
                      </span>
                    )}
                    {item.requesterRole && (
                      <Badge
                        variant={item.requesterRole === "RIDER" ? "warning" : "info"}
                      >
                        {item.requesterRole === "RIDER" ? "Livreur Pro" : "Client"}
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
                        ? "Déjà connecté ✓"
                        : item.status === "PENDING"
                        ? "À envoyer"
                        : "Expiré"}
                    </Badge>
                  </div>
                  <p className="text-[11px] text-[#7D725E]">
                    Demandé à{" "}
                    {new Date(item.createdAt).toLocaleTimeString("fr-CI", {
                      hour: "2-digit",
                      minute: "2-digit",
                      second: "2-digit",
                    })}{" "}
                    • Expire à{" "}
                    {new Date(item.expiresAt).toLocaleTimeString("fr-CI", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>

                {isPending && item.code ? (
                  <div className="flex flex-wrap items-center gap-2.5">
                    <div className="px-4 py-2 rounded-xl bg-white border-2 border-[#FA7410] font-black text-xl tracking-[0.25em] text-[#1C1814]">
                      {item.code}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopy(item.id, item.code!)}
                      className="h-10 px-3 rounded-xl bg-white border border-[#E8DEC9] text-xs font-bold text-[#1C1814] hover:bg-neutral-50 inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      {copiedId === item.id ? (
                        <CheckCircle2 className="w-4 h-4 text-[#2E8B57]" />
                      ) : (
                        <Copy className="w-4 h-4 text-[#DE5E06]" />
                      )}
                      <span>Copier</span>
                    </button>

                    <a
                      href={buildWhatsAppLink(item)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-10 px-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5 shadow-sm"
                    >
                      <MessageCircle className="w-4 h-4 fill-current" />
                      <span>WhatsApp 1-clic</span>
                    </a>

                    <a
                      href={`tel:${item.phone}`}
                      className="h-10 px-3 rounded-xl bg-[#1C1814] text-white text-xs font-bold inline-flex items-center gap-1"
                      title="Appeler pour dicter le code"
                    >
                      <Phone className="w-3.5 h-3.5" />
                    </a>
                  </div>
                ) : (
                  <span className="text-xs font-bold text-[#7D725E]">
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
