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
  const [payoutChannel, setPayoutChannel] = React.useState<
    "WAVE" | "ORANGE" | "MTN" | "MOOV"
  >("WAVE");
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
      toast.success("Demande de retrait Mobile Money envoyée !");
      setPayoutAmount("");
      loadEarnings();
    } catch (err: any) {
      toast.error(err?.message || "Impossible de demander le retrait.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleSettleCash = async () => {
    const cashDebt = data?.cashOnHandXOF || 0;
    if (cashDebt < 100) {
      toast.info("Aucune commission espèces à reverser.");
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
        toast.success(`Lien de reversement généré (${res.reference})`);
      }
    } catch (err: any) {
      toast.error(err?.message || "Erreur lors du reversement.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="container max-w-3xl mx-auto px-4 py-12 text-center text-xs font-bold text-[#7A7468]">
        Chargement de votre portefeuille...
      </div>
    );
  }

  return (
    <div className="container max-w-3xl mx-auto px-4 py-5 sm:py-8 space-y-5">
      <div>
        <h1 className="text-xl sm:text-2xl font-black text-[#121115]">
          Gains & Portefeuille
        </h1>
        <p className="text-xs text-[#7A7468]">
          Solde disponible, espèces à reverser et retraits Mobile Money.
        </p>
      </div>

      {/* 3 compteurs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E8DEC9]">
          <span className="text-xs font-semibold text-[#7A7468] block">
            Solde disponible
          </span>
          <span className="text-2xl font-black text-emerald-700 block mt-1">
            {formatXOF(data?.walletBalanceXOF ?? 0)}
          </span>
          <span className="text-[11px] text-[#7A7468] mt-0.5 block">
            Retirable vers Mobile Money
          </span>
        </div>

        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E8DEC9]">
          <span className="text-xs font-semibold text-[#7A7468] block">
            Cash à reverser
          </span>
          <span className="text-2xl font-black text-[#E52E2D] block mt-1">
            {formatXOF(data?.cashOnHandXOF ?? 0)}
          </span>
          {(data?.cashOnHandXOF ?? 0) >= 100 ? (
            <button
              type="button"
              onClick={handleSettleCash}
              disabled={submitting}
              className="mt-1.5 text-xs font-extrabold text-[#E52E2D] hover:underline cursor-pointer"
            >
              Reverser maintenant →
            </button>
          ) : (
            <span className="text-[11px] text-[#7A7468] mt-0.5 block">
              À jour
            </span>
          )}
        </div>

        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E8DEC9]">
          <span className="text-xs font-semibold text-[#7A7468] block">
            Total cumulé
          </span>
          <span className="text-2xl font-black text-[#121115] block mt-1">
            {formatXOF(data?.totalEarnedXOF ?? 0)}
          </span>
          <span className="text-[11px] text-emerald-700 font-semibold mt-0.5 block">
            {data?.completedDeliveries ?? 0} course(s) livrée(s)
          </span>
        </div>
      </div>

      {/* Retrait */}
      <form
        onSubmit={handleRequestPayout}
        className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E8DEC9] space-y-3.5"
      >
        <h2 className="text-sm font-extrabold text-[#121115]">
          Retirer mes gains vers Mobile Money
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <input
            type="number"
            inputMode="numeric"
            min={1000}
            step={100}
            placeholder="Montant (min. 1 000 F)"
            value={payoutAmount}
            onChange={(e) => setPayoutAmount(e.target.value)}
            className="h-11 px-3.5 rounded-xl bg-[#FAF7F2] border border-[#E8DEC9] text-xs font-bold text-[#121115] focus:bg-white focus:outline-none focus:border-[#E52E2D]"
          />
          <select
            value={payoutChannel}
            onChange={(e) => setPayoutChannel(e.target.value as any)}
            className="h-11 px-3.5 rounded-xl bg-[#FAF7F2] border border-[#E8DEC9] text-xs font-bold text-[#121115] focus:bg-white focus:outline-none focus:border-[#E52E2D]"
          >
            <option value="WAVE">Wave</option>
            <option value="ORANGE">Orange Money</option>
            <option value="MTN">MTN MoMo</option>
            <option value="MOOV">Moov Money</option>
          </select>
          <Button type="submit" size="md" disabled={submitting} className="h-11 text-xs">
            {submitting ? "Envoi..." : "Demander le retrait"}
          </Button>
        </div>
      </form>

      {/* Historique des mouvements */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E8DEC9] space-y-3">
        <h2 className="text-sm font-extrabold text-[#121115]">
          Derniers mouvements
        </h2>
        {!data?.transactions || data.transactions.length === 0 ? (
          <p className="text-xs text-[#7A7468]">Aucune opération enregistrée.</p>
        ) : (
          <div className="space-y-2 text-xs">
            {data.transactions.map((tx: any) => (
              <div
                key={tx.id}
                className="flex items-center justify-between gap-2 p-3 rounded-xl bg-[#FAF7F2] border border-[#E8DEC9]"
              >
                <div>
                  <span className="font-bold text-[#121115] block">
                    {tx.description}
                  </span>
                  <span className="text-[11px] text-[#7A7468]">
                    {new Date(tx.createdAt).toLocaleDateString("fr-CI", {
                      day: "numeric",
                      month: "short",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
                <span
                  className={`font-black shrink-0 ${
                    tx.amountXOF >= 0 ? "text-emerald-700" : "text-[#E52E2D]"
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
