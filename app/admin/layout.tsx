import * as React from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  Package,
  Bike,
  CreditCard,
  AlertTriangle,
  FolderTree,
  Shield,
  ArrowLeft,
} from "lucide-react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#FBF5E8] text-[#1C1814]">
      {/* Admin Sidebar */}
      <aside className="w-full md:w-64 bg-white border-r border-[#E8DEC9] flex flex-col p-4 shrink-0">
        <div className="flex items-center justify-between pb-4 border-b border-[#E8DEC9] mb-4">
          <Link href="/admin" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#FA7410] flex items-center justify-center text-[#1C1814] font-black">
              FL
            </div>
            <div>
              <span className="font-extrabold text-sm block">FindLiv Admin</span>
              <span className="text-[10px] text-[#DE5E06] font-semibold">Supervision Abidjan</span>
            </div>
          </Link>
          <Link href="/" className="text-xs text-[#7D725E] hover:text-[#1C1814]" title="Retour au site">
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>

        <nav className="flex-1 space-y-1 text-xs font-bold text-[#5C5343]">
          <Link
            href="/admin"
            className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl hover:bg-[#FBF5E8] hover:text-[#1C1814] transition-colors"
          >
            <LayoutDashboard className="w-4 h-4 text-[#DE5E06]" />
            <span>Vue d&apos;ensemble</span>
          </Link>
          <Link
            href="/admin/commandes"
            className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl hover:bg-[#FBF5E8] hover:text-[#1C1814] transition-colors"
          >
            <Package className="w-4 h-4 text-[#DE5E06]" />
            <span>Commandes</span>
          </Link>
          <Link
            href="/admin/livreurs"
            className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl hover:bg-[#FBF5E8] hover:text-[#1C1814] transition-colors"
          >
            <Bike className="w-4 h-4 text-[#DE5E06]" />
            <span>Livreurs & Validation</span>
          </Link>
          <Link
            href="/admin/tarifs"
            className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl hover:bg-[#FBF5E8] hover:text-[#1C1814] transition-colors"
          >
            <CreditCard className="w-4 h-4 text-[#DE5E06]" />
            <span>Grille Tarifaire</span>
          </Link>
          <Link
            href="/admin/litiges"
            className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl hover:bg-[#FBF5E8] hover:text-[#1C1814] transition-colors"
          >
            <AlertTriangle className="w-4 h-4 text-[#D64545]" />
            <span>Litiges & Réclamations</span>
          </Link>
          <Link
            href="/admin/categories"
            className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl hover:bg-[#FBF5E8] hover:text-[#1C1814] transition-colors"
          >
            <FolderTree className="w-4 h-4 text-[#DE5E06]" />
            <span>Catégories</span>
          </Link>
          <Link
            href="/admin/audit"
            className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl hover:bg-[#FBF5E8] hover:text-[#1C1814] transition-colors"
          >
            <Shield className="w-4 h-4 text-[#2F6FB3]" />
            <span>Journal d&apos;audit</span>
          </Link>
        </nav>
      </aside>

      {/* Main content area */}
      <main className="flex-1 p-6 md:p-8 overflow-y-auto">{children}</main>
    </div>
  );
}

