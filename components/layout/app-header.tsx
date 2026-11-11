"use client";

import Link from "next/link";
import Image from "next/image";
import { Bike, User, Compass, Plus } from "lucide-react";

export function AppHeader() {
  return (
    <header className="sticky top-0 z-40 w-full px-3 py-2.5 sm:px-6 sm:py-3 transition-all duration-300">
      {/* Background ambient lighting orbs to create liquid glass refraction */}
      <div className="absolute top-0 left-1/4 -z-10 w-72 h-16 bg-[#FA7410]/15 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute top-0 right-1/4 -z-10 w-64 h-16 bg-[#FFE6D0]/40 blur-3xl rounded-full pointer-events-none" />

      {/* Floating Liquid Glass Dock */}
      <div className="container max-w-5xl mx-auto liquid-glass-dock rounded-3xl h-16 sm:h-18 px-3.5 sm:px-5 flex items-center justify-between transition-all">
        
        {/* Brand with Liquid Glass Emblem */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative p-1.5 rounded-2xl bg-white/70 backdrop-blur-md border border-white/90 shadow-[inset_0_1px_2px_rgba(255,255,255,1),0_4px_16px_rgba(43,38,32,0.06)] group-hover:scale-105 transition-all duration-300">
            <Image
              src="/img/logo.png"
              alt="FindLiv"
              width={38}
              height={38}
              className="w-8 h-8 sm:w-9 sm:h-9 object-contain rounded-xl mix-blend-multiply"
              priority
            />
          </div>

          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-black text-xl sm:text-2xl tracking-tight text-[#1C1814] leading-none">
                Find<span className="text-[#DE5E06]">Liv</span>
              </span>
              <span className="text-[9px] font-black uppercase px-2 py-0.5 rounded-full bg-[#FA7410]/10 text-[#DE5E06] border border-[#FA7410]/30 tracking-wider shadow-[inset_0_1px_1px_rgba(255,255,255,0.8)]">
                Abidjan
              </span>
            </div>
            <span className="text-[10px] font-medium text-[#7D725E] tracking-tight mt-0.5">
              Un trajet, un livreur, un suivi
            </span>
          </div>
        </Link>

        {/* Center Desktop Navigation in Glass Pills */}
        <nav className="hidden md:flex items-center gap-2 text-xs font-bold text-[#5C5343]">
          <Link
            href="/commander"
            className="px-3.5 py-2 rounded-2xl hover:text-[#DE5E06] hover:bg-white/50 transition-all"
          >
            Commander
          </Link>
          <Link
            href="/suivi/FLV-8241"
            className="px-3.5 py-2 rounded-2xl hover:text-[#DE5E06] hover:bg-white/50 transition-all flex items-center gap-1.5"
          >
            <Compass className="w-3.5 h-3.5 text-[#DE5E06]" />
            <span>Suivi direct</span>
          </Link>
          <Link
            href="/livreur"
            className="px-3.5 py-2 rounded-2xl hover:text-[#DE5E06] hover:bg-white/50 transition-all flex items-center gap-1.5"
          >
            <Bike className="w-4 h-4 text-[#DE5E06]" />
            <span>Espace Livreur</span>
          </Link>
          <Link
            href="/admin"
            className="px-3 py-2 rounded-2xl text-[11px] text-[#7D725E] hover:text-[#1C1814] hover:bg-white/40 transition-all"
          >
            Supervision
          </Link>
        </nav>

        {/* Right Glass CTAs */}
        <div className="flex items-center gap-2.5">
          <Link
            href="/commander"
            className="liquid-amber-button inline-flex items-center justify-center gap-1.5 h-10 sm:h-11 px-4 sm:px-5 rounded-2xl text-white font-extrabold text-xs sm:text-sm tracking-wide"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>Nouvelle course</span>
          </Link>

          <Link
            href="/profil"
            className="liquid-pill w-10 h-10 sm:w-11 sm:h-11 rounded-2xl flex items-center justify-center text-[#5C5343] hover:text-[#1C1814]"
            aria-label="Mon profil"
          >
            <User className="w-4 h-4 sm:w-5 sm:h-5" />
          </Link>
        </div>

      </div>
    </header>
  );
}
