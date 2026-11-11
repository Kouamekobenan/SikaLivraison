"use client";

import Link from "next/link";
import { Button } from "../components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-[#FBF5E8] text-center">
      <span className="text-6xl font-black text-[#FA7410]">404</span>
      <h1 className="text-2xl font-black text-[#1C1814] mt-2">Page introuvable</h1>
      <p className="text-xs text-[#5C5343] mt-1 mb-6">
        Cette destination n&apos;existe pas ou a été déplacée.
      </p>
      <Link href="/">
        <Button size="md">Retour à l&apos;accueil</Button>
      </Link>
    </div>
  );
}
