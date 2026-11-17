"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Plus, Clock, Bike, User } from "lucide-react";
import { cn } from "../../lib/utils/cn";

export function BottomNav() {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Accueil", icon: Home },
    { href: "/historique", label: "Activité", icon: Clock },
    { href: "/commander", label: "Commander", icon: Plus, isPrimary: true },
    { href: "/livreur", label: "Livreur", icon: Bike },
    { href: "/profil", label: "Profil", icon: User },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden px-3 pb-3 pt-1 pointer-events-none">
      <div className="max-w-md mx-auto liquid-glass-dock rounded-3xl h-16 flex items-center justify-around px-2 pointer-events-auto">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive =
            pathname === link.href ||
            (link.href !== "/" && pathname.startsWith(link.href));

          if (link.isPrimary) {
            return (
              <Link
                key={link.href}
                href={link.href}
                className="flex flex-col items-center justify-center -mt-6 group"
              >
                <div className="liquid-red-button w-13 h-13 rounded-2xl text-white flex items-center justify-center border-2 border-white/60 shadow-lg group-active:scale-95 transition-transform">
                  <Icon className="w-6 h-6 stroke-[3]" />
                </div>
                <span className="text-[10px] font-black text-[#E52E2D] mt-1">
                  {link.label}
                </span>
              </Link>
            );
          }

          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex flex-col items-center justify-center w-14 py-1 gap-1 text-[11px] font-semibold transition-all",
                isActive
                  ? "text-[#E52E2D]"
                  : "text-[#7A7468] hover:text-[#121115]"
              )}
            >
              <div
                className={cn(
                  "p-1.5 rounded-xl transition-all",
                  isActive && "bg-[#E52E2D]/15 text-[#E52E2D] shadow-[inset_0_1px_1px_rgba(255,255,255,0.8)]"
                )}
              >
                <Icon className={cn("w-5 h-5", isActive && "stroke-[2.5]")} />
              </div>
              <span className={cn("text-[10px]", isActive ? "font-extrabold text-[#E52E2D]" : "font-medium")}>
                {link.label}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
