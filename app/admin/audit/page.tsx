"use client";

import * as React from "react";
import { adminApi } from "../../../lib/api/client";

export default function AdminAuditPage() {
  const [logs, setLogs] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    adminApi
      .listAuditLogs()
      .then((res) => setLogs(res || []))
      .catch(() => setLogs([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-6xl mx-auto space-y-5">
      <div>
        <h1 className="text-xl sm:text-2xl font-black text-[#121115]">
          Journal d&apos;Audit & Sécurité
        </h1>
        <p className="text-xs text-[#7A7468] mt-0.5">
          Historique horodaté des actions administratives.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-[#E8DEC9] overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-xs text-[#7A7468]">
            Chargement du journal...
          </div>
        ) : logs.length === 0 ? (
          <div className="p-8 text-center text-xs text-[#7A7468]">
            Aucune action sensible enregistrée pour le moment.
          </div>
        ) : (
          <div className="divide-y divide-[#E8DEC9]/70">
            {logs.map((l) => (
              <div
                key={l.id}
                className="p-4 text-xs flex items-center justify-between gap-3 hover:bg-[#FAF7F2]"
              >
                <div className="min-w-0">
                  <span className="font-black text-[#E52E2D] block">
                    {l.action}
                  </span>
                  <span className="text-[#121115] font-medium">
                    {l.entityType} #{l.entityId?.slice(0, 8)}
                  </span>
                </div>
                <div className="text-right text-[#7A7468] shrink-0">
                  <div className="font-semibold text-[#121115]">
                    {l.actor?.name || "Système"}
                  </div>
                  <div className="text-[11px]">
                    {new Date(l.createdAt).toLocaleString("fr-CI")}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
