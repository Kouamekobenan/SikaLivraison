"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { Button } from "../../../components/ui/button";
import { useAuth } from "../../../context/auth-context";
import { authApi } from "../../../lib/api/client";
import { ArrowLeft, ShieldCheck } from "lucide-react";

function VerificationContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { setSession } = useAuth();

  const phone = searchParams.get("phone") || "+2250700000000";
  const roleParam = (searchParams.get("role") as "CLIENT" | "RIDER" | null) || undefined;
  const nameParam = searchParams.get("name") || undefined;

  const [otp, setOtp] = React.useState(["", "", "", ""]);
  const [devHint, setDevHint] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    if (typeof window !== "undefined") {
      const savedCode = sessionStorage.getItem("findliv_dev_otp");
      if (savedCode && savedCode.length === 4) {
        setDevHint(savedCode);
        setOtp(savedCode.split(""));
      }
    }
  }, []);

  const handleChange = (index: number, val: string) => {
    const clean = val.replace(/\D/g, "");
    if (!clean) {
      const next = [...otp];
      next[index] = "";
      setOtp(next);
      return;
    }

    const newOtp = [...otp];
    newOtp[index] = clean.slice(-1);
    setOtp(newOtp);

    if (index < 3) {
      document.getElementById(`otp-${index + 1}`)?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      document.getElementById(`otp-${index - 1}`)?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 4);
    if (pasted.length === 4) {
      e.preventDefault();
      setOtp(pasted.split(""));
      document.getElementById("otp-3")?.focus();
    }
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    const code = otp.join("");
    if (code.length !== 4) {
      toast.error("Veuillez saisir les 4 chiffres du code SMS.");
      return;
    }

    setLoading(true);
    try {
      const res = await authApi.verifyOtp({
        phone,
        code,
        name: nameParam,
        role: roleParam,
      });

      if (typeof window !== "undefined") {
        sessionStorage.removeItem("findliv_dev_otp");
      }

      setSession({
        accessToken: res.accessToken,
        refreshToken: res.refreshToken,
        user: res.user,
      });

      toast.success(`Connecté en tant que ${res.user.name}`);

      if (res.user.role === "ADMIN") {
        router.push("/admin");
      } else if (res.user.role === "RIDER") {
        if (!res.user.riderProfile?.plateNumber) {
          router.push("/livreur/onboarding");
        } else {
          router.push("/livreur");
        }
      } else {
        router.push("/");
      }
    } catch (err: any) {
      toast.error(err?.message || "Code de vérification invalide.");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    try {
      const res = await authApi.requestOtp({
        phone,
        name: nameParam,
        role: roleParam,
      });
      if (res.devOtpCode) {
        setDevHint(res.devOtpCode);
        setOtp(res.devOtpCode.split(""));
        toast.success(`Nouveau code : ${res.devOtpCode}`);
      } else {
        toast.success("Nouveau code SMS envoyé !");
      }
    } catch (err: any) {
      toast.error(err?.message || "Erreur lors du renvoi du code.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-[#FAF7F2] px-4 py-8 sm:py-12">
      <div className="w-full max-w-md space-y-4">
        <div className="flex items-center justify-between px-1">
          <Link
            href="/connexion"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#4A463D] hover:text-[#121115] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Changer de numéro</span>
          </Link>
          <span className="text-[11px] font-bold text-[#7A7468]">
            Sika Livraison • Daloa
          </span>
        </div>

        <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-[#E8DEC9] shadow-sm text-center space-y-5">
          <div className="w-11 h-11 rounded-2xl bg-[#FEECEB] text-[#E52E2D] flex items-center justify-center mx-auto">
            <ShieldCheck className="w-5 h-5" />
          </div>

          <div>
            <h1 className="text-xl font-black text-[#121115]">Vérification du code</h1>
            <p className="text-xs text-[#4A463D] mt-1">
              Code à 4 chiffres pour <strong className="text-[#121115]">{phone}</strong>
            </p>
          </div>

          {devHint && (
            <div className="p-3.5 rounded-2xl bg-[#FEECEB]/70 border border-[#E52E2D]/30 space-y-0.5">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#E52E2D] block">
                Votre code de connexion immédiat
              </span>
              <span className="text-2xl font-black tracking-[0.28em] text-[#121115] block">
                {devHint}
              </span>
            </div>
          )}

          <form onSubmit={handleVerify} className="space-y-5">
            <div className="flex justify-center gap-3">
              {otp.map((digit, i) => (
                <input
                  key={i}
                  id={`otp-${i}`}
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(i, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(i, e)}
                  onPaste={handlePaste}
                  className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-[#FAF7F2] border-2 border-[#E8DEC9] text-center text-2xl font-black text-[#121115] focus:outline-none focus:border-[#E52E2D] focus:bg-white transition-colors"
                />
              ))}
            </div>

            <Button type="submit" size="md" fullWidth disabled={loading}>
              {loading ? "Vérification..." : "Valider et continuer"}
            </Button>
          </form>

          <div className="pt-2 text-xs text-[#7A7468]">
            Vous n&apos;avez rien reçu ?{" "}
            <button
              type="button"
              onClick={handleResend}
              className="font-bold text-[#E52E2D] hover:underline cursor-pointer"
            >
              Renvoyer le code
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function VerificationPage() {
  return (
    <React.Suspense fallback={<div className="min-h-screen bg-[#FAF7F2]" />}>
      <VerificationContent />
    </React.Suspense>
  );
}
