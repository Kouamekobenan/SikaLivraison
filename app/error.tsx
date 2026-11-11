"use client";

import { useEffect } from "react";
import { Button } from "../components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-[#FBF5E8] text-center">
      <h1 className="text-xl font-black text-[#1C1814]">Une erreur est survenue</h1>
      <p className="text-xs text-[#5C5343] mt-1 mb-6">
        Impossible de charger la page demandée.
      </p>
      <Button onClick={() => reset()} size="md">
        Réessayer
      </Button>
    </div>
  );
}

