"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { useAuth } from "../../../context/auth-context";
import { authApi } from "../../../lib/api/client";
import { ArrowLeft, Shield, Bike } from "lucide-react";

export default function ConnexionPage() {
  const router = useRouter();
  const { setSession } = useAuth();

  const [mode, setMode] = React.useState<"OTP" | "ADMIN">("OTP");
  const [phone, setPhone] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim()) return;
    setLoading(true);
    try {
      const res = await authApi.requestOtp({ phone: phone.trim() });
      if (res.devOtpCode && typeof window !== "undefined") {
        sessionStorage.setItem("findliv_dev_otp", res.devOtpCode);
        toast.success(`Votre code de connexion : ${res.devOtpCode}`);
      } else {
        toast.success("Code de vérification envoyé par SMS !");
      }
      router.push(`/verification?phone=${encodeURIComponent(res.phone)}`);
    } catch (err: any) {
      toast.error(err?.message || "Impossible d’envoyer le code SMS.");
    } finally {
      setLoading(false);
    }
  };

  const handleAdminSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await authApi.adminLogin({
        email: email.trim(),
        password,
      });
      setSession({
        accessToken: res.accessToken,
        refreshToken: res.refreshToken,
        user: res.user,
      });
      toast.success(`Bienvenue ${res.user.name} !`);
      router.push("/admin");
    } catch (err: any) {
      toast.error(err?.message || "Identifiants administrateur invalides.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-[#FBF5E8] px-4 py-12">
      <div className="w-full max-w-md bg-white rounded-3xl p-8 border border-[#E8DEC9] shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5C5343] hover:text-[#1C1814]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Retour</span>
          </Link>

          <button
            type="button"
            onClick={() => setMode(mode === "OTP" ? "ADMIN" : "OTP")}
            className="inline-flex items-center gap-1 text-[11px] font-bold text-[#7D725E] hover:text-[#DE5E06] cursor-pointer"
          >
            <Shield className="w-3.5 h-3.5" />
            <span>{mode === "OTP" ? "Accès Admin" : "Connexion SMS"}</span>
          </button>
        </div>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-11 h-11 rounded-xl bg-[#E52E2D] flex items-center justify-center text-white shrink-0">
            <Bike className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-black text-[#121115]">
              {mode === "OTP" ? "Connexion" : "Administration Sika"}
            </h1>
            <p className="text-xs text-[#7A7468]">
              {mode === "OTP"
                ? "Espace Client & Livreur — Daloa"
                : "Accès superviseur"}
            </p>
          </div>
        </div>

        {mode === "OTP" ? (
          <form onSubmit={handleOtpSubmit} className="space-y-4">
            <div className="space-y-1.5 text-left">
              <label className="text-xs font-bold text-[#1C1814]">
                Numéro de téléphone
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-3.5 text-sm font-bold text-[#7D725E]">
                  +225
                </span>
                <input
                  type="tel"
                  placeholder="07 48 77 82 81"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  className="w-full h-12 pl-16 pr-4 rounded-xl bg-white border border-[#E8DEC9] text-sm font-semibold text-[#1C1814] focus:outline-none focus:ring-2 focus:ring-[#FA7410]"
                />
              </div>
              <span className="text-[11px] text-[#7D725E]">
                Un code SMS de vérification à 4 chiffres vous sera envoyé.
              </span>
            </div>

            <Button type="submit" size="lg" fullWidth disabled={loading} className="mt-4">
              {loading ? "Envoi du code..." : "Recevoir le code de connexion"}
            </Button>
          </form>
        ) : (
          <form onSubmit={handleAdminSubmit} className="space-y-4">
            <Input
              label="Email administrateur"
              type="email"
              placeholder="admin@sikalivraison.ci"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Input
              label="Mot de passe"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <Button type="submit" size="lg" fullWidth disabled={loading} className="mt-4">
              {loading ? "Connexion..." : "Se connecter au Backoffice"}
            </Button>
          </form>
        )}

        <div className="mt-6 pt-6 border-t border-[#E8DEC9] text-center text-xs text-[#4A463D]">
          Nouveau sur Sika Livraison ?{" "}
          <Link href="/inscription" className="font-bold text-[#E52E2D] hover:underline">
            Créer un compte
          </Link>
        </div>
      </div>
    </div>
  );
}
