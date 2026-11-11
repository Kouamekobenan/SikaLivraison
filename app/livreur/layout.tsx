import * as React from "react";
import Link from "next/link";
import { Bike, Compass, DollarSign, History, User } from "lucide-react";

export default function LivreurLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-[#FBF5E8] text-[#1C1814]">
      {/* Top Rider Header */}
      <header className="sticky top-0 z-40 w-full border-b border-[#E8DEC9] bg-[#FFFFFF]/95 backdrop-blur-md">
        <div className="container max-w-4xl mx-auto flex h-16 items-center justify-between px-4">
          <Link href="/livreur" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-[#FA7410] flex items-center justify-center text-[#1C1814] font-black">
              FL
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-base leading-tight">
                Espace Livreur
              </span>
              <span className="text-[10px] font-semibold text-[#DE5E06]">
                FindLiv Abidjan
              </span>
            </div>
          </Link>

          <nav className="hidden sm:flex items-center gap-5 text-xs font-bold text-[#5C5343]">
            <Link href="/livreur" className="hover:text-[#DE5E06]">
              Tableau de bord
            </Link>
            <Link href="/livreur/missions" className="hover:text-[#DE5E06]">
              Missions
            </Link>
            <Link href="/livreur/gains" className="hover:text-[#DE5E06]">
              Mes gains
            </Link>
            <Link href="/" className="hover:text-[#1C1814] text-[#7D725E]">
              Vue Client
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#2E8B57] animate-pulse" />
            <span className="text-xs font-bold text-[#2E8B57]">En ligne</span>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 pb-20 sm:pb-8">{children}</main>

      {/* Mobile Rider Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 sm:hidden bg-white/95 backdrop-blur-md border-t border-[#E8DEC9] h-16 flex items-center justify-around px-2 pb-safe">
        <Link href="/livreur" className="flex flex-col items-center gap-1 text-[11px] font-bold text-[#DE5E06]">
          <Compass className="w-5 h-5" />
          <span>Missions</span>
        </Link>
        <Link href="/livreur/gains" className="flex flex-col items-center gap-1 text-[11px] font-bold text-[#7D725E]">
          <DollarSign className="w-5 h-5" />
          <span>Gains</span>
        </Link>
        <Link href="/livreur/historique" className="flex flex-col items-center gap-1 text-[11px] font-bold text-[#7D725E]">
          <History className="w-5 h-5" />
          <span>Historique</span>
        </Link>
        <Link href="/livreur/profil" className="flex flex-col items-center gap-1 text-[11px] font-bold text-[#7D725E]">
          <User className="w-5 h-5" />
          <span>Profil</span>
        </Link>
      </div>
    </div>
  );
}

