"use client";

import Link from "next/link";
import { WifiOff } from "lucide-react";
import { Button } from "../../components/ui/button";

export default function OfflinePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-[#FBF5E8] text-center">
      <div className="w-16 h-16 rounded-3xl bg-[#FFF4EA] text-[#DE5E06] flex items-center justify-center mb-4 border border-[#FFA865]">
        <WifiOff className="w-8 h-8" />
      </div>
      <h1 className="text-xl font-black text-[#1C1814]">Connexion Internet interrompue</h1>
      <p className="text-xs text-[#5C5343] max-w-sm mt-1 mb-6">
        FindLiv fonctionne en mode déconnecté pour consulter vos courses récentes. Vérifiez votre réseau mobile.
      </p>
      <Button onClick={() => window.location.reload()} size="md">
        Réessayer
      </Button>
    </div>
  );
}

