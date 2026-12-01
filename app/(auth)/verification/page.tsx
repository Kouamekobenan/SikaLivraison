"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { Button } from "../../../components/ui/button";
import { useAuth } from "../../../context/auth-context";
import { authApi } from "../../../lib/api/client";
import { ArrowLeft } from "lucide-react";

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
    if (val.length > 1) val = val.slice(-1);
    const newOtp = [...otp];
    newOtp[index] = val.replace(/\D/g, "");
    setOtp(newOtp);

    if (val && index < 3) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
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
        toast.info(`Nouveau code SMS (Dev) : ${res.devOtpCode}`);
      } else {
        toast.success("Nouveau code SMS envoyé !");
      }
    } catch (err: any) {
      toast.error(err?.message || "Erreur lors du renvoi du code.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-[#FBF5E8] px-4 py-12">
      <div className="w-full max-w-md bg-white rounded-3xl p-8 border border-[#E8DEC9] shadow-sm text-center">
        <Link
          href="/connexion"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5C5343] hover:text-[#1C1814] mb-6 self-start"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Changer de numéro</span>
        </Link>

        <h1 className="text-xl font-black text-[#1C1814]">Vérification du code</h1>
        <p className="text-xs text-[#5C5343] mt-1 mb-4">
          Code envoyé par SMS au <strong className="text-[#1C1814]">{phone}</strong>
        </p>

        {devHint && (
          <div className="mb-5 p-4 rounded-2xl bg-[#FFF4EA] border-2 border-[#FA7410] text-[#1C1814] space-y-1">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#DE5E06] block">
              Votre code de connexion immédiat
            </span>
            <span className="text-3xl font-black tracking-[0.3em] text-[#1C1814] block">
              {devHint}
            </span>
            <span className="text-[11px] text-[#5C5343] block">
              Affiché directement pour vos tests (sans attente SMS / Admin)
            </span>
          </div>
        )}

        <form onSubmit={handleVerify} className="space-y-6">
          <div className="flex justify-center gap-3">
            {otp.map((digit, i) => (
              <input
                key={i}
                id={`otp-${i}`}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(i, e.target.value)}
                className="w-14 h-14 rounded-2xl bg-[#FBF5E8] border-2 border-[#E8DEC9] text-center text-2xl font-black text-[#1C1814] focus:outline-none focus:border-[#FA7410] focus:bg-white"
              />
            ))}
          </div>

          <Button type="submit" size="lg" fullWidth disabled={loading} className="mt-4">
            {loading ? "Vérification..." : "Valider et continuer"}
          </Button>
        </form>

        <div className="mt-6 text-xs text-[#7D725E]">
          Vous n&apos;avez rien reçu ?{" "}
          <button
            type="button"
            onClick={handleResend}
            className="font-bold text-[#DE5E06] hover:underline cursor-pointer"
          >
            Renvoyer le code
          </button>
        </div>
      </div>
    </div>
  );
}

export default function VerificationPage() {
  return (
    <React.Suspense fallback={<div className="min-h-screen bg-[#FBF5E8]" />}>
      <VerificationContent />
    </React.Suspense>
  );
}
