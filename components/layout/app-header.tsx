"use client";

import Link from "next/link";
import { Bike, User, Compass, Plus } from "lucide-react";
import { siteConfig } from "../../config/site";

export function AppHeader() {
  return (
    <header className="sticky top-0 z-40 w-full px-2.5 py-2 sm:px-6 sm:py-3 transition-all duration-300">
      {/* Background ambient lighting orbs */}
      <div className="absolute top-0 left-1/4 -z-10 w-72 h-16 bg-[#E52E2D]/15 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute top-0 right-1/4 -z-10 w-64 h-16 bg-[#FF6B00]/15 blur-3xl rounded-full pointer-events-none" />

      {/* Floating Liquid Glass Dock */}
      <div className="container max-w-5xl mx-auto liquid-glass-dock rounded-2xl sm:rounded-3xl h-14 sm:h-18 px-3 sm:px-5 flex items-center justify-between transition-all">
        
        {/* Brand with Sika Moto Emblem */}
        <Link href="/" className="flex items-center gap-2 sm:gap-3 group shrink-0">
          <div className="relative p-1.5 sm:p-2 rounded-xl sm:rounded-2xl bg-gradient-to-br from-[#E52E2D] to-[#B91C1C] text-white shadow-md group-hover:scale-105 transition-all duration-300 flex items-center justify-center">
            <Bike className="w-4 h-4 sm:w-6 sm:h-6 stroke-[2.2]" />
            <span className="absolute -top-0.5 -right-0.5 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
          </div>

          <div className="flex flex-col">
            <div className="flex items-center gap-1">
              <span className="font-black text-sm sm:text-2xl tracking-tight text-[#121115] leading-none uppercase">
                SIKA <span className="text-[#E52E2D]">LIVRAISON</span>
              </span>
              <span className="text-[8px] sm:text-[9px] font-black uppercase px-1.5 py-0.2 rounded-full bg-[#E52E2D]/10 text-[#E52E2D] border border-[#E52E2D]/25">
                Daloa
              </span>
            </div>
            <span className="text-[9px] sm:text-[10px] font-bold text-[#7A7468] tracking-tight mt-0.5">
              Rapide à Moto
            </span>
          </div>
        </Link>

        {/* Center Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1.5 text-xs font-bold text-[#4A463D]">
          <Link
            href="/#services"
            className="px-3 py-2 rounded-2xl hover:text-[#E52E2D] hover:bg-white/60 transition-all"
          >
            Nos Services
          </Link>
          <Link
            href="/#gares"
            className="px-3 py-2 rounded-2xl hover:text-[#E52E2D] hover:bg-white/60 transition-all"
          >
            Retrait Gares
          </Link>
          <Link
            href="/suivi/SIKA-8241"
            className="px-3 py-2 rounded-2xl hover:text-[#E52E2D] hover:bg-white/60 transition-all flex items-center gap-1.5"
          >
            <Compass className="w-3.5 h-3.5 text-[#E52E2D]" />
            <span>Suivi direct</span>
          </Link>
          <Link
            href="/livreur"
            className="px-3 py-2 rounded-2xl hover:text-[#E52E2D] hover:bg-white/60 transition-all text-[#7A7468]"
          >
            <span>Livreurs</span>
          </Link>
        </nav>

        {/* Right Glass CTAs */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Quick WhatsApp Pill */}
          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 h-10 px-3.5 rounded-2xl bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold hover:bg-emerald-100 transition-all"
            title="Commander directement sur WhatsApp"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>WhatsApp</span>
          </a>

          {/* New Order Button */}
          <Link
            href="/commander"
            className="liquid-red-button inline-flex items-center justify-center gap-1 h-9 sm:h-11 px-3 sm:px-5 rounded-xl sm:rounded-2xl text-white font-extrabold text-xs sm:text-sm tracking-wide shadow-md active:scale-95 transition-all"
          >
            <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[3]" />
            <span>Commander</span>
          </Link>

          <Link
            href="/profil"
            className="liquid-pill w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl flex items-center justify-center text-[#4A463D] hover:text-[#121115] shrink-0"
            aria-label="Mon profil"
          >
            <User className="w-4 h-4 sm:w-5 sm:h-5" />
          </Link>
        </div>

      </div>
    </header>
  );
}
