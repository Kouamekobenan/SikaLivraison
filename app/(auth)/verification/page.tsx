"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "../../../components/ui/button";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

export default function VerificationPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const phone = searchParams.get("phone") || "+225 07 00 00 00 00";
  const role = searchParams.get("role") || "CLIENT";

  const [otp, setOtp] = React.useState(["", "", "", ""]);

  const handleChange = (index: number, val: string) => {
    if (val.length > 1) val = val.slice(-1);
    const newOtp = [...otp];
    newOtp[index] = val;
    setOtp(newOtp);

    // auto focus next
    if (val && index < 3) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (role === "RIDER") {
      router.push("/livreur");
    } else {
      router.push("/");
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
        <p className="text-xs text-[#5C5343] mt-1 mb-6">
          Code envoyé par SMS au <strong className="text-[#1C1814]">{phone}</strong>
        </p>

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

          <Button type="submit" size="lg" fullWidth className="mt-4">
            Valider et continuer
          </Button>
        </form>

        <div className="mt-6 text-xs text-[#7D725E]">
          Vous n&apos;avez rien reçu ?{" "}
          <button
            type="button"
            onClick={() => alert("Nouveau code envoyé")}
            className="font-bold text-[#DE5E06] hover:underline cursor-pointer"
          >
            Renvoyer le code
          </button>
        </div>
      </div>
    </div>
  );
}

