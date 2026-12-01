"use client";

import Link from "next/link";
import { Bike, User, ArrowUpRight } from "lucide-react";
import { siteConfig } from "../../config/site";

export function AppHeader() {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAF7F2]/90 backdrop-blur-md border-b border-[#E8DEC9]/80">
      <div className="container max-w-5xl mx-auto h-14 sm:h-16 px-4 flex items-center justify-between">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#E52E2D] text-white flex items-center justify-center">
            <Bike className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.2]" />
          </div>
          <span className="font-black text-sm sm:text-lg tracking-tight text-[#121115] uppercase">
            SIKA <span className="text-[#E52E2D]">LIVRAISON</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-5 text-xs font-bold text-[#4A463D]">
          <Link href="/#services" className="hover:text-[#E52E2D] transition-colors">
            Services
          </Link>
          <Link href="/#gares" className="hover:text-[#E52E2D] transition-colors">
            Retrait Gares
          </Link>
          <Link href="/historique" className="hover:text-[#E52E2D] transition-colors">
            Mes courses
          </Link>
          <Link href="/livreur" className="text-[#7A7468] hover:text-[#121115] transition-colors">
            Espace Livreur
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <a
            href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
            className="hidden sm:inline-flex items-center h-9 px-3 rounded-xl text-xs font-bold text-[#4A463D] hover:text-[#121115]"
          >
            {siteConfig.displayPhone}
          </a>

          <a
            href={siteConfig.findiUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="liquid-red-button inline-flex items-center justify-center gap-1 h-9 sm:h-10 px-3 sm:px-4 rounded-xl text-white font-bold text-[11px] sm:text-xs whitespace-nowrap"
          >
            <span>Commander via Findi</span>
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
          </a>

          <Link
            href="/profil"
            className="hidden md:flex w-10 h-10 rounded-xl border border-[#E8DEC9] bg-white items-center justify-center text-[#4A463D] hover:text-[#121115]"
            aria-label="Mon compte"
          >
            <User className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </header>
  );
}
