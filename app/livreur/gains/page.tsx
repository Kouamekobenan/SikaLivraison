"use client";

import * as React from "react";
import { toast } from "sonner";
import { Button } from "../../../components/ui/button";
import { useAuth } from "../../../context/auth-context";
import { ridersApi } from "../../../lib/api/client";
import { formatXOF } from "../../../lib/utils/format-xof";

export default function RiderGainsPage() {
  const { user } = useAuth();
  const [data, setData] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(true);

  const [payoutAmount, setPayoutAmount] = React.useState("");
  const [payoutChannel, setPayoutChannel] = React.useState<"WAVE" | "ORANGE" | "MTN" | "MOOV">("WAVE");
  const [submitting, setSubmitting] = React.useState(false);

  const loadEarnings = React.useCallback(async () => {
    setLoading(true);
    try {
      const res = await ridersApi.getEarnings();
      setData(res);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    loadEarnings();
  }, [loadEarnings]);

  const handleRequestPayout = async (e: React.FormEvent) => {
    e.preventDefault();
    const amount = Number(payoutAmount);
    if (!amount || amount < 1000) {
      toast.error("Le montant minimum de retrait est de 1 000 FCFA.");
      return;
    }
    setSubmitting(true);
    try {
      await ridersApi.requestPayout({
        amountXOF: amount,
        channel: payoutChannel,
        destinationPhone: user?.phone || "+2250701020304",
      });
      toast.success("Demande de versement Mobile Money enregistrée !");
      setPayoutAmount("");
      loadEarnings();
    } catch (err: any) {
      toast.error(err?.message || "Impossible de demander le versement.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleSettleCash = async () => {
    const cashDebt = data?.cashOnHandXOF || 0;
    if (cashDebt < 100) {
      toast.info("Aucune commission espèces à reverser pour le moment.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await ridersApi.settleCash({
        amountXOF: cashDebt,
        channel: payoutChannel,
      });
      if (res.redirectUrl && !res.redirectUrl.includes("simulated=true")) {
        window.location.href = res.redirectUrl;
      } else {
        toast.success(`Lien Jèko généré (Réf: ${res.reference})`);
      }
    } catch (err: any) {
      toast.error(err?.message || "Erreur lors de l’initiation du reversement Jèko.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="container max-w-3xl mx-auto px-4 py-12 text-center text-xs font-bold text-[#5C5343]">
        Chargement de votre portefeuille Pro...
      </div>
    );
  }

  return (
    <div className="container max-w-3xl mx-auto px-4 py-6 space-y-6">
      <div>
        <h1 className="text-2xl font-black text-[#1C1814] mb-1">
          Mes Gains, Espèces & Versements
        </h1>
        <p className="text-xs text-[#5C5343]">
          Suivi de votre portefeuille Pro, commissions espèces et retraits Mobile Money.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-3xl p-5 border border-[#E8DEC9] shadow-sm">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#7D725E] block">
            Solde disponible
          </span>
          <span className="text-2xl font-black text-[#2E8B57] block mt-1">
            {formatXOF(data?.walletBalanceXOF ?? 0)}
          </span>
          <span className="text-[11px] text-[#5C5343] mt-1 block">
            Retirable vers Mobile Money
          </span>
        </div>

        <div className="bg-white rounded-3xl p-5 border border-[#E8DEC9] shadow-sm">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#7D725E] block">
            Commissions espèces à verser
          </span>
          <span className="text-2xl font-black text-[#DE5E06] block mt-1">
            {formatXOF(data?.cashOnHandXOF ?? 0)}
          </span>
          {(data?.cashOnHandXOF ?? 0) >= 100 && (
            <button
              type="button"
              onClick={handleSettleCash}
              disabled={submitting}
              className="mt-2 text-xs font-extrabold text-[#DE5E06] hover:underline cursor-pointer"
            >
              Reverser via Jèko ➔
            </button>
          )}
        </div>

        <div className="bg-white rounded-3xl p-5 border border-[#E8DEC9] shadow-sm">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#7D725E] block">
            Gains cumulés
          </span>
          <span className="text-2xl font-black text-[#1C1814] block mt-1">
            {formatXOF(data?.totalEarnedXOF ?? 0)}
          </span>
          <span className="text-[11px] text-[#2E8B57] font-semibold mt-1 block">
            {data?.completedDeliveries ?? 0} prestations livrées
          </span>
        </div>
      </div>

      {/* Demande de retrait */}
      <form
        onSubmit={handleRequestPayout}
        className="bg-white rounded-3xl p-6 border border-[#E8DEC9] shadow-sm space-y-4"
      >
        <h2 className="text-sm font-extrabold text-[#1C1814]">
          Demander un retrait vers Mobile Money
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input
            type="number"
            min={1000}
            step={100}
            placeholder="Montant (min. 1 000 FCFA)"
            value={payoutAmount}
            onChange={(e) => setPayoutAmount(e.target.value)}
            className="h-11 px-3.5 rounded-xl bg-[#FAF7F2] border border-[#E8DEC9] text-xs font-bold text-[#1C1814]"
          />
          <select
            value={payoutChannel}
            onChange={(e) => setPayoutChannel(e.target.value as any)}
            className="h-11 px-3.5 rounded-xl bg-[#FAF7F2] border border-[#E8DEC9] text-xs font-bold text-[#1C1814]"
          >
            <option value="WAVE">Wave</option>
            <option value="ORANGE">Orange Money</option>
            <option value="MTN">MTN MoMo</option>
            <option value="MOOV">Moov Money</option>
          </select>
          <Button type="submit" disabled={submitting}>
            {submitting ? "Traitement..." : "Retirer mes gains"}
          </Button>
        </div>
      </form>

      {/* Grand Livre */}
      <div className="bg-white rounded-3xl p-6 border border-[#E8DEC9] shadow-sm">
        <h2 className="text-sm font-extrabold text-[#1C1814] mb-4">
          Historique des mouvements financiers
        </h2>
        {!data?.transactions || data.transactions.length === 0 ? (
          <p className="text-xs text-[#7D725E]">Aucune écriture comptable pour le moment.</p>
        ) : (
          <div className="space-y-3 text-xs">
            {data.transactions.map((tx: any) => (
              <div
                key={tx.id}
                className="flex items-center justify-between p-3 rounded-xl bg-[#FBF5E8]"
              >
                <div>
                  <span className="font-bold text-[#1C1814] block">{tx.description}</span>
                  <span className="text-[#7D725E]">
                    {new Date(tx.createdAt).toLocaleDateString("fr-CI", {
                      day: "numeric",
                      month: "short",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
                <span
                  className={`font-black ${
                    tx.amountXOF >= 0 ? "text-[#2E8B57]" : "text-[#DE5E06]"
                  }`}
                >
                  {tx.amountXOF >= 0 ? "+" : ""}
                  {formatXOF(tx.amountXOF)}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
