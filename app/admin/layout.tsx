"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { toast } from "sonner";
import { useAuth } from "../../context/auth-context";
import { getRealtimeSocket } from "../../lib/realtime/channels";
import { cn } from "../../lib/utils/cn";
import {
  LayoutDashboard,
  Package,
  Bike,
  CreditCard,
  AlertTriangle,
  FolderTree,
  Shield,
  ArrowLeft,
  Smartphone,
  Users,
  BarChart3,
  Wallet,
  Menu,
  X,
  ChevronRight,
} from "lucide-react";

interface NavItem {
  href: string;
  label: string;
  icon: React.ElementType;
  exact?: boolean;
  liveDot?: boolean;
}

const NAV_GROUPS: { title: string; items: NavItem[] }[] = [
  {
    title: "Opérations",
    items: [
      { href: "/admin", label: "Vue d'ensemble", icon: LayoutDashboard, exact: true },
      { href: "/admin/commandes", label: "Commandes", icon: Package },
      { href: "/admin/codes-sms", label: "Codes SMS / OTP", icon: Smartphone, liveDot: true },
      { href: "/admin/litiges", label: "Litiges", icon: AlertTriangle },
    ],
  },
  {
    title: "Flotte & Finance",
    items: [
      { href: "/admin/livreurs", label: "Livreurs & KYC", icon: Bike },
      { href: "/admin/versements", label: "Versements", icon: Wallet },
      { href: "/admin/utilisateurs", label: "Utilisateurs", icon: Users },
    ],
  },
  {
    title: "Configuration",
    items: [
      { href: "/admin/categories", label: "Catégories & Prix", icon: FolderTree },
      { href: "/admin/tarifs", label: "Grille Tarifaire", icon: CreditCard },
      { href: "/admin/statistiques", label: "Statistiques", icon: BarChart3 },
      { href: "/admin/audit", label: "Journal d'audit", icon: Shield },
    ],
  },
];

const MOBILE_PRIMARY_TABS: NavItem[] = [
  { href: "/admin", label: "Accueil", icon: LayoutDashboard, exact: true },
  { href: "/admin/commandes", label: "Courses", icon: Package },
  { href: "/admin/livreurs", label: "Livreurs", icon: Bike },
  { href: "/admin/codes-sms", label: "SMS", icon: Smartphone, liveDot: true },
];

const ALL_ITEMS = NAV_GROUPS.flatMap((g) => g.items);

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { user, isAuthenticated } = useAuth();
  const [moreOpen, setMoreOpen] = React.useState(false);

  const isLinkActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

  const currentPage =
    ALL_ITEMS.find((item) => isLinkActive(item.href, item.exact))?.label ||
    "Supervision";

  // Notification globale sur toutes les pages Admin dès qu'un utilisateur demande un code OTP
  React.useEffect(() => {
    if (!isAuthenticated || user?.role !== "ADMIN") return;
    const socket = getRealtimeSocket();
    if (!socket) return;

    const onOtpRequested = (payload: {
      phone: string;
      code: string;
      requesterName?: string | null;
      requesterRole?: string | null;
    }) => {
      toast.warning(
        `Code OTP demandé par ${payload.requesterName || payload.phone} (${payload.requesterRole || "CLIENT"}) : ${payload.code}`,
        { duration: 15000 }
      );
    };

    socket.on("admin:otp-requested", onOtpRequested);
    return () => {
      socket.off("admin:otp-requested", onOtpRequested);
    };
  }, [isAuthenticated, user?.role]);

  // Ferme le menu "Plus" lors d'un changement de route
  React.useEffect(() => {
    setMoreOpen(false);
  }, [pathname]);

  const isMoreRouteActive = !MOBILE_PRIMARY_TABS.some((t) =>
    isLinkActive(t.href, t.exact)
  );

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#FAF7F2] text-[#121115]">
      {/* DESKTOP SIDEBAR */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 bg-white border-r border-[#E8DEC9] z-30">
        <div className="h-16 px-5 border-b border-[#E8DEC9] flex items-center justify-between shrink-0">
          <Link href="/admin" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#E52E2D] flex items-center justify-center text-white font-black text-sm">
              SL
            </div>
            <div>
              <span className="font-black text-sm block leading-none tracking-tight">
                SIKA ADMIN
              </span>
              <span className="text-[10px] text-[#7A7468] font-semibold block mt-0.5">
                Backoffice Daloa
              </span>
            </div>
          </Link>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
          {NAV_GROUPS.map((group) => (
            <div key={group.title} className="space-y-1">
              <span className="px-3 text-[10px] font-extrabold uppercase tracking-wider text-[#7A7468] block mb-1.5">
                {group.title}
              </span>
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = isLinkActive(item.href, item.exact);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl text-xs font-bold transition-colors",
                      active
                        ? "bg-[#E52E2D] text-white shadow-xs"
                        : "text-[#4A463D] hover:bg-[#FAF7F2] hover:text-[#121115]"
                    )}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon
                        className={cn(
                          "w-4 h-4 shrink-0",
                          active ? "text-white" : "text-[#7A7468]"
                        )}
                      />
                      <span>{item.label}</span>
                    </span>
                    {item.liveDot && (
                      <span
                        className={cn(
                          "w-2 h-2 rounded-full animate-pulse shrink-0",
                          active ? "bg-white" : "bg-emerald-500"
                        )}
                      />
                    )}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="p-3 border-t border-[#E8DEC9] space-y-2">
          {user && (
            <div className="px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#E8DEC9]">
              <span className="text-xs font-extrabold text-[#121115] block truncate">
                {user.name || "Administrateur"}
              </span>
              <span className="text-[10px] text-[#7A7468] block truncate">
                {user.email || user.phone}
              </span>
            </div>
          )}
          <Link
            href="/"
            className="flex items-center justify-center gap-1.5 h-9 rounded-xl border border-[#E8DEC9] bg-white text-xs font-bold text-[#4A463D] hover:text-[#121115] hover:bg-[#FAF7F2] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Retour au site client</span>
          </Link>
        </div>
      </aside>

      {/* MAIN COLUMN */}
      <div className="flex-1 flex flex-col lg:pl-64 min-w-0">
        {/* TOP BAR (Mobile + Desktop) */}
        <header className="sticky top-0 z-20 h-14 sm:h-16 bg-white/95 backdrop-blur-md border-b border-[#E8DEC9] px-4 lg:px-8 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <Link
              href="/admin"
              className="lg:hidden w-8 h-8 rounded-xl bg-[#E52E2D] text-white font-black text-xs flex items-center justify-center shrink-0"
            >
              SL
            </Link>
            <div className="min-w-0">
              <span className="text-sm sm:text-base font-black text-[#121115] truncate block leading-tight">
                {currentPage}
              </span>
              <span className="text-[10px] font-semibold text-[#7A7468] hidden sm:block">
                Sika Livraison • Daloa
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="/admin/codes-sms"
              className="hidden sm:inline-flex items-center gap-1.5 h-9 px-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold hover:bg-emerald-100 transition-colors"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Relais OTP</span>
            </Link>

            <Link
              href="/"
              className="lg:hidden inline-flex items-center gap-1 h-9 px-3 rounded-xl border border-[#E8DEC9] bg-[#FAF7F2] text-xs font-bold text-[#4A463D]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Site</span>
            </Link>
          </div>
        </header>

        {/* WORKSPACE CONTENT */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 pb-24 lg:pb-10">
          {children}
        </main>
      </div>

      {/* MOBILE "PLUS" DRAWER */}
      {moreOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-black/40 backdrop-blur-xs flex items-end"
          onClick={() => setMoreOpen(false)}
        >
          <div
            className="w-full bg-white rounded-t-3xl border-t border-[#E8DEC9] p-4 pb-6 max-h-[82vh] overflow-y-auto space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#E8DEC9]">
              <div>
                <h2 className="text-base font-black text-[#121115]">Menu Admin</h2>
                <p className="text-[11px] text-[#7A7468]">
                  Gestion complète Sika Livraison
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMoreOpen(false)}
                className="w-9 h-9 rounded-xl bg-[#FAF7F2] border border-[#E8DEC9] flex items-center justify-center text-[#121115] cursor-pointer"
                aria-label="Fermer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4">
              {NAV_GROUPS.map((group) => (
                <div key={group.title} className="space-y-1.5">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#7A7468] px-1 block">
                    {group.title}
                  </span>
                  <div className="rounded-2xl border border-[#E8DEC9] divide-y divide-[#E8DEC9]/70 overflow-hidden">
                    {group.items.map((item) => {
                      const Icon = item.icon;
                      const active = isLinkActive(item.href, item.exact);
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          className={cn(
                            "flex items-center justify-between p-3.5 text-xs font-bold transition-colors",
                            active
                              ? "bg-[#FEECEB] text-[#E52E2D]"
                              : "bg-white text-[#121115] hover:bg-[#FAF7F2]"
                          )}
                        >
                          <span className="flex items-center gap-3">
                            <Icon
                              className={cn(
                                "w-4 h-4",
                                active ? "text-[#E52E2D]" : "text-[#4A463D]"
                              )}
                            />
                            <span>{item.label}</span>
                          </span>
                          <ChevronRight className="w-4 h-4 text-[#7A7468]" />
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MOBILE BOTTOM NAVIGATION (App-style icons + labels) */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-white/95 backdrop-blur-md border-t border-[#E8DEC9]">
        <div className="max-w-md mx-auto h-15 flex items-center justify-around px-1">
          {MOBILE_PRIMARY_TABS.map((item) => {
            const Icon = item.icon;
            const active = isLinkActive(item.href, item.exact);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative flex flex-col items-center justify-center flex-1 py-1.5 gap-1 transition-colors",
                  active ? "text-[#E52E2D]" : "text-[#7A7468] hover:text-[#121115]"
                )}
              >
                <div className="relative">
                  <Icon
                    className={cn("w-5 h-5", active ? "stroke-[2.4]" : "stroke-[1.9]")}
                  />
                  {item.liveDot && (
                    <span className="absolute -top-0.5 -right-1 w-2 h-2 rounded-full bg-emerald-500" />
                  )}
                </div>
                <span className={cn("text-[10px]", active ? "font-bold" : "font-medium")}>
                  {item.label}
                </span>
              </Link>
            );
          })}

          <button
            type="button"
            onClick={() => setMoreOpen(true)}
            className={cn(
              "flex flex-col items-center justify-center flex-1 py-1.5 gap-1 cursor-pointer transition-colors",
              moreOpen || isMoreRouteActive
                ? "text-[#E52E2D]"
                : "text-[#7A7468] hover:text-[#121115]"
            )}
          >
            <Menu
              className={cn(
                "w-5 h-5",
                moreOpen || isMoreRouteActive ? "stroke-[2.4]" : "stroke-[1.9]"
              )}
            />
            <span
              className={cn(
                "text-[10px]",
                moreOpen || isMoreRouteActive ? "font-bold" : "font-medium"
              )}
            >
              Plus
            </span>
          </button>
        </div>
      </nav>
    </div>
  );
}
