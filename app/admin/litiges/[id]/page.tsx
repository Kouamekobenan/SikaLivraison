"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function AdminLitigeDetailPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Link href="/admin/litiges" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5C5343]">
        <ArrowLeft className="w-4 h-4" />
        <span>Retour aux litiges</span>
      </Link>
      <div className="bg-white rounded-3xl p-6 border border-[#E8DEC9]">
        <h1 className="text-xl font-bold">Détail du litige</h1>
      </div>
    </div>
  );
}

