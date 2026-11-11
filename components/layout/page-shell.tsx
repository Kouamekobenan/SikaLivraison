import * as React from "react";
import { AppHeader } from "./app-header";
import { BottomNav } from "./bottom-nav";
import { Footer } from "./footer";

interface PageShellProps {
  children: React.ReactNode;
  showHeader?: boolean;
  showNav?: boolean;
  showFooter?: boolean;
}

export function PageShell({
  children,
  showHeader = true,
  showNav = true,
  showFooter = true,
}: PageShellProps) {
  return (
    <div className="relative min-h-screen flex flex-col bg-[#FBF5E8] text-[#1C1814] overflow-x-hidden selection:bg-[#FA7410]/20 selection:text-[#DE5E06]">
      {/* Liquid ambient backdrop orbs */}
      <div className="fixed top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-gradient-to-br from-[#FFE6D0]/60 via-[#FA7410]/10 to-transparent blur-[120px] pointer-events-none -z-10" />
      <div className="fixed top-[30%] right-[-15%] w-[45vw] h-[45vw] rounded-full bg-gradient-to-bl from-[#FFA865]/15 via-[#FFE6D0]/30 to-transparent blur-[140px] pointer-events-none -z-10" />
      <div className="fixed bottom-[-10%] left-[20%] w-[40vw] h-[40vw] rounded-full bg-gradient-to-tr from-[#FA7410]/10 to-transparent blur-[100px] pointer-events-none -z-10" />

      {showHeader && <AppHeader />}
      <main className="flex-1 flex flex-col">{children}</main>
      {showFooter && <Footer />}
      {showNav && <BottomNav />}
    </div>
  );
}
