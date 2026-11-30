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
    <div className="max-w-4xl mx-auto space-y-6">
      <h1 className="text-2xl font-black text-[#1C1814]">
        Journal d&apos;Audit & Sécurité
      </h1>
      <div className="bg-white rounded-3xl p-6 border border-[#E8DEC9] space-y-3">
        {loading ? (
          <p className="text-xs text-[#5C5343]">Chargement du journal...</p>
        ) : logs.length === 0 ? (
          <p className="text-xs text-[#5C5343]">
            Aucune action sensible enregistrée pour le moment.
          </p>
        ) : (
          logs.map((l) => (
            <div
              key={l.id}
              className="p-3 rounded-xl bg-[#FBF5E8] text-xs flex items-center justify-between"
            >
              <div>
                <span className="font-extrabold text-[#DE5E06] block">{l.action}</span>
                <span className="text-[#1C1814]">
                  {l.entityType} #{l.entityId?.slice(0, 8)}
                </span>
              </div>
              <div className="text-right text-[#7D725E]">
                <div>{l.actor?.name || "Système"}</div>
                <div className="text-[10px]">
                  {new Date(l.createdAt).toLocaleString("fr-CI")}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
