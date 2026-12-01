"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bike, Compass, Wallet, History, User, ArrowLeft } from "lucide-react";
import { cn } from "../../lib/utils/cn";

const NAV_ITEMS = [
  { href: "/livreur", label: "Accueil", icon: Bike, exact: true },
  { href: "/livreur/missions", label: "Missions", icon: Compass },
  { href: "/livreur/gains", label: "Gains", icon: Wallet },
  { href: "/livreur/historique", label: "Historique", icon: History },
  { href: "/livreur/profil", label: "Profil", icon: User },
];

export default function LivreurLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#121115]">
      {/* Top Header */}
      <header className="sticky top-0 z-40 w-full border-b border-[#E8DEC9] bg-white/95 backdrop-blur-md">
        <div className="container max-w-4xl mx-auto flex h-14 sm:h-16 items-center justify-between px-4">
          <Link href="/livreur" className="flex items-center gap-2.5 shrink-0">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#E52E2D] text-white flex items-center justify-center">
              <Bike className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.2]" />
            </div>
            <div className="flex flex-col">
              <span className="font-black text-sm sm:text-base leading-none tracking-tight">
                SIKA <span className="text-[#E52E2D]">LIVREUR</span>
              </span>
              <span className="text-[10px] font-semibold text-[#7A7468] mt-0.5">
                Daloa & environs
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1.5 text-xs font-bold">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href, item.exact);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "px-3 py-2 rounded-xl transition-colors",
                    active
                      ? "bg-[#E52E2D]/10 text-[#E52E2D]"
                      : "text-[#4A463D] hover:text-[#121115] hover:bg-[#FAF7F2]"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 h-9 px-3 rounded-xl border border-[#E8DEC9] bg-[#FAF7F2] text-xs font-bold text-[#4A463D] hover:text-[#121115] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Site client</span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 pb-24 md:pb-10">{children}</main>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white/95 backdrop-blur-md border-t border-[#E8DEC9]">
        <div className="max-w-md mx-auto h-15 flex items-center justify-around px-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href, item.exact);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center justify-center flex-1 py-1.5 gap-1 transition-colors",
                  active ? "text-[#E52E2D]" : "text-[#7A7468] hover:text-[#121115]"
                )}
              >
                <Icon className={cn("w-5 h-5", active ? "stroke-[2.4]" : "stroke-[1.9]")} />
                <span className={cn("text-[10px]", active ? "font-bold" : "font-medium")}>
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
