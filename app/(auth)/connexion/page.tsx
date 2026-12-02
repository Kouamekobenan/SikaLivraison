"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { Button } from "../../../components/ui/button";
import { useAuth } from "../../../context/auth-context";
import { authApi } from "../../../lib/api/client";
import {
  ArrowLeft,
  ShieldCheck,
  Bike,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Phone,
  AlertCircle,
} from "lucide-react";

function ConnexionContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { setSession } = useAuth();

  const initialMode = searchParams.get("mode") === "admin" ? "ADMIN" : "OTP";
  const [mode, setMode] = React.useState<"OTP" | "ADMIN">(initialMode);

  const [phone, setPhone] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  const switchMode = (nextMode: "OTP" | "ADMIN") => {
    setMode(nextMode);
    setErrorMsg("");
  };

  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim()) return;
    setErrorMsg("");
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
      const msg = err?.message || "Impossible d’envoyer le code SMS.";
      setErrorMsg(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleAdminSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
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
      const msg = err?.message || "Email ou mot de passe administrateur invalide.";
      setErrorMsg(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-[#FAF7F2] px-4 py-8 sm:py-12">
      <div className="w-full max-w-md space-y-4">
        {/* Retour accueil */}
        <div className="flex items-center justify-between px-1">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#4A463D] hover:text-[#121115] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Retour à l&apos;accueil</span>
          </Link>

          <span className="text-[11px] font-bold text-[#7A7468]">
            Sika Livraison • Daloa
          </span>
        </div>

        {/* Carte principale */}
        <div className="bg-white rounded-2xl sm:rounded-3xl border border-[#E8DEC9] shadow-sm overflow-hidden">
          {/* Sélecteur de portail */}
          <div className="p-2 bg-[#FAF7F2] border-b border-[#E8DEC9] grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => switchMode("OTP")}
              className={`h-10 rounded-xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-all ${
                mode === "OTP"
                  ? "bg-white text-[#121115] shadow-xs border border-[#E8DEC9]"
                  : "text-[#7A7468] hover:text-[#121115]"
              }`}
            >
              <Phone className="w-3.5 h-3.5 text-[#E52E2D]" />
              <span>Client / Livreur</span>
            </button>

            <button
              type="button"
              onClick={() => switchMode("ADMIN")}
              className={`h-10 rounded-xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-all ${
                mode === "ADMIN"
                  ? "bg-[#121115] text-white shadow-xs"
                  : "text-[#7A7468] hover:text-[#121115]"
              }`}
            >
              <ShieldCheck
                className={`w-3.5 h-3.5 ${
                  mode === "ADMIN" ? "text-[#E52E2D]" : "text-[#7A7468]"
                }`}
              />
              <span>Administration</span>
            </button>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            {/* En-tête contextuel */}
            <div className="flex items-center gap-3.5">
              <div
                className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                  mode === "ADMIN"
                    ? "bg-[#121115] text-white"
                    : "bg-[#E52E2D] text-white"
                }`}
              >
                {mode === "ADMIN" ? (
                  <ShieldCheck className="w-5 h-5" />
                ) : (
                  <Bike className="w-5 h-5" />
                )}
              </div>
              <div>
                <h1 className="text-lg sm:text-xl font-black text-[#121115] tracking-tight">
                  {mode === "OTP" ? "Connexion rapide" : "Portail Administrateur"}
                </h1>
                <p className="text-xs text-[#7A7468] mt-0.5">
                  {mode === "OTP"
                    ? "Accédez à vos courses ou à votre espace livreur."
                    : "Supervision sécurisée du backoffice Sika."}
                </p>
              </div>
            </div>

            {errorMsg && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            {mode === "OTP" ? (
              <form onSubmit={handleOtpSubmit} className="space-y-4">
                <div className="space-y-1.5 text-left">
                  <label className="text-xs font-bold text-[#121115] block">
                    Numéro de téléphone
                  </label>
                  <div className="relative flex items-center">
                    <span className="absolute left-3.5 text-xs font-extrabold text-[#4A463D] pr-2.5 border-r border-[#E8DEC9]">
                      +225
                    </span>
                    <input
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="07 48 77 82 81"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      className="w-full h-11 pl-16 pr-4 rounded-xl bg-[#FAF7F2] border border-[#E8DEC9] text-sm font-bold text-[#121115] placeholder:text-[#7A7468] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E52E2D]/15 focus:border-[#E52E2D] transition-colors"
                    />
                  </div>
                  <span className="text-[11px] text-[#7A7468] block">
                    Un code à 4 chiffres vous sera envoyé pour valider l&apos;accès.
                  </span>
                </div>

                <Button type="submit" size="md" fullWidth disabled={loading}>
                  {loading ? "Envoi du code..." : "Recevoir mon code"}
                </Button>
              </form>
            ) : (
              <form onSubmit={handleAdminSubmit} className="space-y-4">
                <div className="space-y-1.5 text-left">
                  <label
                    htmlFor="admin-email"
                    className="text-xs font-bold text-[#121115] block"
                  >
                    Adresse email professionnelle
                  </label>
                  <div className="relative flex items-center">
                    <Mail className="w-4 h-4 text-[#7A7468] absolute left-3.5 pointer-events-none" />
                    <input
                      id="admin-email"
                      type="email"
                      autoComplete="email"
                      placeholder="admin@sikalivraison.ci"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full h-11 pl-10 pr-4 rounded-xl bg-[#FAF7F2] border border-[#E8DEC9] text-sm font-medium text-[#121115] placeholder:text-[#7A7468] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E52E2D]/15 focus:border-[#E52E2D] transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5 text-left">
                  <label
                    htmlFor="admin-password"
                    className="text-xs font-bold text-[#121115] block"
                  >
                    Mot de passe
                  </label>
                  <div className="relative flex items-center">
                    <Lock className="w-4 h-4 text-[#7A7468] absolute left-3.5 pointer-events-none" />
                    <input
                      id="admin-password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      placeholder="Saisissez votre mot de passe"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="w-full h-11 pl-10 pr-11 rounded-xl bg-[#FAF7F2] border border-[#E8DEC9] text-sm font-medium text-[#121115] placeholder:text-[#7A7468] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E52E2D]/15 focus:border-[#E52E2D] transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={
                        showPassword
                          ? "Masquer le mot de passe"
                          : "Afficher le mot de passe"
                      }
                      title={
                        showPassword
                          ? "Masquer le mot de passe"
                          : "Afficher le mot de passe"
                      }
                      className="absolute right-2 w-8 h-8 rounded-lg flex items-center justify-center text-[#7A7468] hover:text-[#121115] hover:bg-[#E8DEC9]/40 cursor-pointer transition-colors"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                <Button
                  type="submit"
                  size="md"
                  fullWidth
                  disabled={loading}
                  className="mt-2"
                >
                  {loading ? "Connexion en cours..." : "Accéder au Backoffice"}
                </Button>
              </form>
            )}

            {mode === "OTP" && (
              <div className="pt-4 border-t border-[#E8DEC9] text-center text-xs text-[#4A463D]">
                Pas encore de compte ?{" "}
                <Link
                  href="/inscription"
                  className="font-bold text-[#E52E2D] hover:underline"
                >
                  Créer un compte
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ConnexionPage() {
  return (
    <React.Suspense fallback={<div className="min-h-screen bg-[#FAF7F2]" />}>
      <ConnexionContent />
    </React.Suspense>
  );
}
