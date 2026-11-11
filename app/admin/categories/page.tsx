"use client";

import * as React from "react";
import { CATEGORIES } from "../../../config/categories";

export default function AdminCategoriesPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h1 className="text-2xl font-black text-[#1C1814]">
        Catégories de Livraison
      </h1>
      <div className="bg-white rounded-3xl p-6 border border-[#E8DEC9] space-y-3">
        {CATEGORIES.map((c) => (
          <div key={c.id} className="flex items-center justify-between p-3 rounded-xl bg-[#FBF5E8]">
            <div>
              <span className="font-extrabold text-sm block">{c.name}</span>
              <span className="text-xs text-[#5C5343]">{c.description}</span>
            </div>
            <span className="font-black text-[#DE5E06]">{c.basePrice} FCFA</span>
          </div>
        ))}
      </div>
    </div>
  );
}

