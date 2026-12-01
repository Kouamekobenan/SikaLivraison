"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, PlusCircle, Clock, User } from "lucide-react";
import { cn } from "../../lib/utils/cn";

export function BottomNav() {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Accueil", icon: Home },
    { href: "/commander", label: "Commander", icon: PlusCircle },
    { href: "/historique", label: "Activité", icon: Clock },
    { href: "/profil", label: "Compte", icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white/95 backdrop-blur-md border-t border-[#E8DEC9]">
      <div className="max-w-md mx-auto h-15 flex items-center justify-around px-2">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive =
            pathname === link.href ||
            (link.href !== "/" && pathname.startsWith(link.href));

          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex flex-col items-center justify-center flex-1 py-1.5 gap-1 transition-colors",
                isActive ? "text-[#E52E2D]" : "text-[#7A7468] hover:text-[#121115]"
              )}
            >
              <Icon className={cn("w-5 h-5", isActive ? "stroke-[2.4]" : "stroke-[1.9]")} />
              <span className={cn("text-[10px]", isActive ? "font-bold" : "font-medium")}>
                {link.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
